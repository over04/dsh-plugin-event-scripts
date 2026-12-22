import type { SandboxInput } from '../shared/wire.js'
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
  const {owner,hook,target,client,log}=resources(s,transport)
  const {session,project,summary}=sessionOf(input,owner)
  freeze(session)
  const factory=new Media()
  const media=freeze({bytes:factory.bytes.bind(factory),base64:factory.base64.bind(factory)})
  const {submission,plan}=submissionFor(session,new Content(...s.parts),s.canSend,factory)
  const run=freeze({id:s.id,root_id:s.root_id,deadline_ms:s.deadline_ms,hook,log,...(s.writable ? {submission,media} : {})})
  const ctx=freeze({get_settings:()=>settings,get_run:()=>run,
    ...(target ? {get_workspace:()=>target} : s.type.startsWith('project.') ? {get_project:()=>s.type==='project.closed'?summary:project} : {get_session:()=>session}),
    ...(s.type.startsWith('input.') ? {get_client:()=>client} : {}),
  })
  const {default:handler}=await load()
  if (typeof handler!=='function') throw Error('入口必须 default 导出函数')
  let value:unknown
  try { value=await handler(s.writable ? event : readonly(event),ctx) }
  catch (error) { return JSON.stringify({kind:'exception',text:String(error instanceof Error?error.message:error).slice(0,4096)}) }
  return JSON.stringify({kind:'result',value:s.writable?value:undefined,plan:value===null&&plan.messages.length?plan:undefined})
}
