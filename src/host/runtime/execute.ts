import {z} from 'zod'
import { events } from '../../shared/events.js'
import {runProcess, type ProcessSandbox} from '../isolation/process.js'
import type { ScriptEvent } from '../../shared/hooks.js'
import { logLevel, notice, problem, type Hook, type Workspace } from '../../shared/protocol.js'
import type { Snapshot } from '../../shared/wire.js'
import {Storage} from './storage.js'
import type {DebugLogs} from '../diagnostics/logs.js'
import type {Notifications} from '../diagnostics/notifications.js'
import type {Store} from '../workspace/store.js'

export class HandlerException extends Error {}
export const message=z.discriminatedUnion('kind',[
  z.object({kind:z.literal('failure'),text:z.string().max(4096)}),
  z.object({kind:z.literal('exception'),text:z.string().max(4096)}),
  z.object({kind:z.literal('result'),value:z.unknown().optional(),plan:z.unknown().optional()}),
  z.object({kind:z.literal('rpc'),seq:z.int().positive(),body:z.string().max(131072)}),
  notice.extend({kind:z.literal('notify')}),
  z.object({kind:z.literal('log'),level:logLevel,text:z.string().max(4096)}),
])
type Result=Extract<z.infer<typeof message>,{kind:'result'}>
export type Logger=Record<'info'|'warn'|'error',(text:string)=>void>

export class Executor {
  readonly storage=new Storage()
  constructor(private store:Store,private logger:Logger,private notifications:Notifications,private logs:DebugLogs,private services:{sandbox?:ProcessSandbox}) {}
  execute(ws:Workspace,hook:Hook,event:ScriptEvent,snapshot:Snapshot,code:string,signal:AbortSignal):Promise<Result> {
    const sid='sessionId' in event ? event.sessionId : undefined
    const lease=new AbortController()
    const active=AbortSignal.any([signal,lease.signal])
    return runProcess<Result>(this.services.sandbox,{code,event,snapshot},signal,(value,reply)=>{
      const msg=message.parse(value)
      if (msg.kind==='result') return {result:msg}
      if (msg.kind==='failure') throw Error(msg.text)
      if (msg.kind==='exception') throw new HandlerException(msg.text)
      if (msg.kind==='rpc') {
        const respond=(value:unknown)=>reply({seq:msg.seq,body:JSON.stringify(value)})
        void this.storage.call(this.store,snapshot,sid,msg.body,active).then(result=>respond({result}),error=>respond({error:problem(error)}))
      } else if (msg.kind==='notify') {
        if (events[event.type].scope!=='session') this.notifications.send(null,msg,true)
        else if (sid) this.notifications.send(sid,msg)
      } else {
        this.logs.append(ws,hook,'script',msg.level,msg.text,sid)
        this.logger[msg.level](`${ws.name} / ${hook.name}: ${msg.text}`)
      }
    }).finally(()=>lease.abort())
  }
}
