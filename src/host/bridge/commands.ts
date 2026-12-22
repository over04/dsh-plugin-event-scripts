import type { CommandService, LogEvent } from '../platform/types.js'
import { record, str } from '../platform/records.js'
import type {Runtime} from '../runtime/dispatch.js'
import type {Store} from '../workspace/store.js'
import {problem} from '../../shared/protocol.js'

/** Register only active, checked bindings. The engine never gets commands.execute. */
export function registerCommands(service:CommandService,store:Store,runtime:Runtime,warn:(e:unknown)=>void) {
  const entries=new Map<string,{key:string;dispose:()=>void}>()
  return store.watch(()=>{
    const failures=new Map<string,string>()
    const desired=new Map<string,{key:string;hookId:string;description:string}>()
    for (const ws of store.list()) if (ws.enabled) for (const h of ws.hooks) {
      if (h.enabled&&h.event==='command.invoked'&&h.commandName) desired.set(h.commandName,{key:JSON.stringify([h.id,h.name]),hookId:h.id,description:h.name})
    }
    for (const [name,item] of entries) if (item.key!==desired.get(name)?.key) {
      item.dispose();entries.delete(name)
    }
    for (const [name,{key,hookId,description}] of desired) {
      if (entries.has(name)) continue
      try {
        const dispose=service.register({name,description,recordInput:false,input:{hint:'参数或附件',attachments:true},
          async handler({commandId,agent,rawInput,attachments,signal}) {
            if (!runtime.deliveries.claim('command:'+commandId)) return {kind:'error',text:'命令已经处理'}
            let commit:(()=>void)|undefined, failure:string|undefined
            try {
              const outcome=await runtime.run({type:'command.invoked',sessionId:agent.id,timestamp:Date.now(),
                name,commandId,rawInput,text:rawInput,attachmentCount:attachments.length},signal,{
                agent,hookId,root:commandId,blocks:[...attachments,{type:'text',text:rawInput}],
                stage:action=>{commit=action}, reject:reason=>{failure=reason},
              })
              signal.throwIfAborted()
              if (outcome!==null||failure||entries.get(name)?.key!==key) return {kind:'error',text:failure??'脚本命令未完成'}
              commit?.()
              return {kind:'success'}
            } catch (error) {return {kind:'error',text:problem(error)}}
          },
        })
        entries.set(name,{key,dispose})
      } catch (error) {
        const reason=`命令 /${name} 注册失败：${problem(error)}`
        failures.set(hookId,reason)
        warn(reason)
      }
    }
    return failures
  },()=>{for (const entry of entries.values()) entry.dispose();entries.clear()})
}


export class CommandFeed {
  private readonly pending=new Map<string,{start:number; sessionId:string}>()
  observe(runtime:Runtime,sessionId:string,event:LogEvent) {
    if (event.type!=='command/run'&&event.type!=='command/done') return
    const data=record(event.data),commandId=str(data.commandId),timestamp=Date.now()
    if (!commandId) return
    if (event.type==='command/run') {
      if (record(data.source).kind!=='user'||this.pending.has(commandId)) return
      if (this.pending.size>=1024) this.pending.delete(this.pending.keys().next().value!)
      this.pending.set(commandId,{start:timestamp,sessionId})
      runtime.observe({type:'command.started',sessionId,commandId,timestamp,name:str(data.name)},{root:commandId})
    } else {
      const row=this.pending.get(commandId)
      if (row?.sessionId!==sessionId) return
      this.pending.delete(commandId)
      if (data.kind==='error') runtime.observe({type:'command.failed',sessionId,commandId,timestamp,errorCode:'COMMAND_ERROR',message:str(data.text)},{root:commandId})
      runtime.observe({type:'command.finished',sessionId,commandId,timestamp,status:str(data.kind),durationMs:Math.max(0,timestamp-row.start)},{root:commandId})
    }
  }
}
