import type { Attachment, Attempt, CommandCall, Message, Step, Turn } from '../../shared/hooks.js'
import type { SandboxInput } from '../../shared/wire.js'
import { events } from '../../shared/events.js'
import type { StorageOwner } from '../../shared/contract/storage.js'
import { collection, freeze } from './values.js'
import { Content } from './content.js'
import { workingDirectory } from './media.js'

export function sessionOf({snapshot:s,event}:SandboxInput, owner:(scope:'session'|'project')=>StorageOwner) {
  const project=!s.project ? null : freeze({
    id:s.project.id,name:s.project.name,root:freeze({path:s.project.path}),...owner('project'),
    sessions:collection(s.project.members.map(id=>freeze({id,project_id:s.project!.id})),item=>item.id),
  })
  const summary=project && freeze({id:project.id,name:project.name})
  const definitions=s.commands.map(data=>{
    const command=freeze({...data,prepare(raw_input:string,attachments:readonly Attachment[]=[]):CommandCall {
      if (attachments.length && (!data.accepts_attachments || (data.name==='goal' && /^\s*(pause|resume|clear)(?:\s|$)/.test(raw_input)))) throw Error('ATTACHMENTS_NOT_ALLOWED')
      return freeze({kind:'command',command,raw_input,attachments:freeze([...attachments])})
    }})
    return command
  })
  const commands=freeze({...collection(definitions,d=>d.name),async parse(line:string){
    const match=/^\/([a-z][a-z0-9_-]*)(?=$|[\t\n\r ])/.exec(line)
    const command=match && definitions.find(d=>d.name===match[1])
    return command&&match?command.prepare(line.slice(match[0].length)):null
  }})
  const {history}=s
  const turns:Turn[]=[]
  const messages:Message[]=[]
  const membership=project ? {kind:'project' as const,project} : {kind:'standalone' as const}
  let currentTurn:Turn|undefined, currentStep:Step|undefined, currentAttempt:Attempt|undefined, currentMessage:Message|undefined
  const session={...membership,commands,cwd:s.cwd?workingDirectory(s.cwd):null,id:String(event.sessionId),selected_model:s.model,usage:history.usage,context:freeze({limit_tokens:history.limit}),...owner('session'),
    turns:collection(turns,t=>t.number),messages:collection(messages,m=>m.id)}
  for (const t of history.turns) {
    const steps:Step[]=[]
    const turn:Turn={number:t.number,session,usage:t.usage,steps:collection(steps,step=>step.number)}
    for (const item of t.steps) {
      const attempts:Attempt[]=[]
      const step:Step={number:item.number,turn,usage:item.usage,locked_model:item.model,attempts:collection(attempts,a=>a.id)}
      for (const a of item.attempts) attempts.push(freeze({...a,step}))
      if (event.turn===t.number && event.step===item.number) {
        const attempt=attempts.find(a=>a.id===event.attemptId)
        currentStep=step; currentAttempt=attempt
        if (attempt) Object.assign(step,{attempt})
        Object.assign(turn,{step})
      }
      steps.push(freeze(step))
    }
    turns.push(freeze(turn))
    if (event.turn===t.number) {currentTurn=turn; Object.assign(session,{turn})}
  }
  const related=events[s.type].message && typeof event.messageId==='string' ? event.messageId : undefined
  // A draft can be the current message without being a committed history row.
  const rows=[...history.messages]
  if (related!==undefined && !rows.some(m=>m.id===related)) {
    const user=s.type.startsWith('prompt.') || s.type==='message.userCommitted'
    rows.push({id:related,role:user?'user':'assistant',seq:0,text:String(event.text??'')})
  }
  for (const [index,m] of rows.entries()) {
    const message:Message=freeze({...m,session,content:new Content(m.text),
      quote({start,end}={start:0,end:m.text.length}){
        const splits=(i:number)=>/[\uD800-\uDBFF]/.test(m.text.charAt(i-1))&&/[\uDC00-\uDFFF]/.test(m.text.charAt(i))
        if (!Number.isInteger(start)||!Number.isInteger(end)||start<0||end<start||end>m.text.length||splits(start)||splits(end)) throw Error('INVALID_RANGE')
        return freeze({kind:'quote' as const,message_id:m.id,text:m.text.slice(start,end)})
      },
    })
    if (index<history.messages.length) messages.push(message)
    if (related===m.id) {currentMessage=message; Object.assign(session,{message})}
  }
  return { session, project, summary, currentTurn, currentStep, currentAttempt, currentMessage }
}
