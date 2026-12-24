import type { ScriptEvent, ModelRef } from '../../shared/hooks.js'
import type { History } from '../../shared/wire.js'
import type { LogEvent,SessionLog } from './types.js'
import { record, count, textOfRecord } from './records.js'
import { selection } from './models.js'
import { usageOf, committedUsage, sumUsage } from './usage.js'

type Step=History['turns'][number]['steps'][number]
interface State {turns:History['turns'];messages:History['messages'];active?:Step;model:ModelRef|null;limit:number|null;end:number}
const cache=new WeakMap<SessionLog,State>()
// Cache only committed facts. A simulated current step must never become a later historical fact.
export async function historyFor(session:SessionLog|undefined,seq:number|undefined,event:ScriptEvent,selected:ModelRef|null):Promise<History>{
  const end=seq??session?.seq,prev=session&&cache.get(session)
  const state:State=prev&&end!==undefined&&prev.end<=end?prev:{turns:[],messages:[],limit:null,model:null,end:0}
  const from=state.end
  const rows=session?.readEvents?await session.readEvents(from,end):session?.snapshotEvents?.(undefined,end)?.slice(from)??[]
  // Parallel invocations may finish in a different order; rebase only the still missing suffix.
  if(state.end>(end??Infinity))return historyFor(session,end,event,selected)
  const events=rows.slice(state.end-from)
  let turns=state.turns,messages=state.messages,active=state.active,model=state.model,limit=state.limit,remaining=512*1024
  const index=new Map(turns.map(t=>[t.number,t]))
  function turn(number:number) {
    let t=index.get(number)
    if (!t) { t={number,usage:usageOf(null),steps:[]};index.set(number,t);turns.push(t) }
    return t
  }
  function step(t:number,n:number) {
    const steps=turn(t).steps
    const prev=steps.find(x=>x.number===n)
    if (prev) return prev
    const item:typeof steps[number]={number:n,usage:usageOf(null),model,attempts:[]}
    steps.push(item);return item
  }
  for (const e of events) {
    const d=record(e.data)
    if (e.type==='request/context') {
      model=selection(d);limit=count(d.contextWindow)
      // Context follows step/start. Only the active step may inherit this new route.
      if (active && model) active.model=model
      continue
    }
    if (e.type==='turn/start'||e.type==='turn/end'||e.type==='step/end') active=undefined
    if (typeof d.turn==='number') {
      turn(d.turn)
      if (typeof d.step==='number') {
        const s=step(d.turn,d.step)
        if (e.type==='step/start') active=s
        if (e.type==='assistant/message'||e.type==='assistant/attempt') {
          s.model=selection(record(d.message).source)??model
          s.attempts.push({id:String(e.seq),usage:committedUsage(d)})
          s.usage=sumUsage(s.attempts.map(a=>a.usage))
          const t=turn(d.turn);t.usage=sumUsage(t.steps.map(s=>s.usage))
        }
      }
    }
    const m=e.type==='user/message'?d:record(d.message)
    if ((e.type==='user/message' && record(m.source).kind==='user'||e.type==='assistant/message') && typeof m.id==='string' && (m.role==='user'||m.role==='assistant')) {
      messages.push({id:m.id,role:m.role,seq:e.seq??0,text:textOfRecord(m)})
    }
  }
  for (let i=messages.length-1;i>=0;i--) {
    if ((remaining-=messages[i].text.length)<0 || messages.length-i>256) {messages.splice(0,i+1);break}
  }
  if(session&&end!==undefined){
    Object.assign(state,{active,model,limit,end})
    if((cache.get(session)?.end??0)<=end)cache.set(session,state)
  }
  // Every queued caller owns an isolated view; shared arrays stay private to the cache.
  turns=structuredClone(turns);messages=messages.slice();index.clear();for(const t of turns)index.set(t.number,t)
  if ('turn' in event) {
    const t=turn(event.turn)
    if ('step' in event) {
      const s=step(event.turn,event.step)
      if (event.type==='step.proposed'||event.type==='step.started'||event.type==='prompt.beforeSend') s.model=selected??s.model
      else s.model??=selected
      if ('attemptId' in event) {
        const last=s.attempts.at(-1)
        if (event.type==='stream.committed' && last?.id===String(event.seq)) last.id=event.attemptId
        else s.attempts.push({id:event.attemptId,usage:event.type==='stream.usage'?event.usage:null})
        s.usage=sumUsage(s.attempts.map(a=>a.usage))
      }
      t.usage=sumUsage(t.steps.map(s=>s.usage))
    }
  }
  if (event.type==='prompt.afterSend'&&!messages.some(m=>m.id===event.messageId)) messages.push({id:event.messageId,role:'user',seq:0,text:event.text})
  return {turns,messages,limit,usage:sumUsage(turns.map(t=>t.usage))}
}
