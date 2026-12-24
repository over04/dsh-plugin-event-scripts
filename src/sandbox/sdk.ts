import type { SandboxInput } from '../shared/wire.js'
import { events, hasTurn, hasStep, hasAttempt } from '../shared/events.js'
import { Media } from './domain/media.js'
import { Content } from './domain/content.js'
import { sessionOf } from './domain/session.js'
import { settingsOf } from './domain/settings.js'
import { submissionFor } from './domain/submission.js'
import { freeze, readonly } from './domain/values.js'
import { resources, type Transport } from './resources.js'

export { Content }

export async function invoke(input:SandboxInput, transport:Transport, load:()=>Promise<{default:unknown}>) {
  const {snapshot:s,event}=input
  const settings=settingsOf(s.providers)
  readonly(s)
  const {owner,hook,target,client,log,variables}=resources(s,transport)
  const {session,project,summary,currentTurn,currentStep,currentAttempt,currentMessage}=sessionOf(input,owner)
  freeze(session)
  const factory=new Media()
  const media=freeze({bytes:factory.bytes.bind(factory),base64:factory.base64.bind(factory)})
  const {submission,plan}=submissionFor(session,new Content(...s.parts),s.canSend,factory)
  const run=freeze({id:s.id,root_id:s.root_id,deadline_ms:s.deadline_ms,hook,log,...(s.writable ? {submission,media} : {})})
  const {scope,message}=events[s.type]
  const member=freeze({id:event.sessionId})
  const ctx=freeze({
    get_config:()=>s.settings??freeze({}),get_settings:()=>settings, get_run:()=>run, get_script_workspace:()=>hook.workspace,
    get_client:()=>client, get_vars:variables,
    ...(scope==='session' ? {get_session:()=>session} : {}),
    ...(scope==='workspace' ? {get_workspace:()=>target} : {}),
    ...(scope==='project'||scope==='member'||scope==='closed' ? {get_project:()=>scope==='closed'?summary:project} : {}),
    ...(scope==='member' ? {get_session_ref:()=>member} : {}),
    ...(hasTurn(s.type) ? {get_turn:()=>currentTurn} : {}),
    ...(hasStep(s.type) ? {get_step:()=>currentStep} : {}),
    ...(hasAttempt(s.type) ? {get_attempt:()=>currentAttempt} : {}),
    ...(message ? {get_message:()=>currentMessage} : {}),
    ...(s.writable ? {get_submission:()=>submission,get_media:()=>media} : {}),
  })
  const {default:handler}=await load()
  if (typeof handler!=='function') throw Error('入口必须 default 导出函数')
  let value:unknown
  try { value=await handler(s.writable ? event : readonly(event),ctx) }
  catch (error) { return JSON.stringify({kind:'exception',text:String(error instanceof Error?error.message:error).slice(0,4096)}) }
  return JSON.stringify({kind:'result',value:s.writable?value:undefined,plan:value===null&&plan.messages.length?plan:undefined})
}
