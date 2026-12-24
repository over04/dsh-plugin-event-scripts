import {z} from 'zod'
import {Metrics,Observers} from '../diagnostics/metrics.js'
import type {RequestData} from '../../shared/studio.js'
import type {EventName, EventOf, ScriptEvent} from '../../shared/hooks.js'
import {canSubmit} from '../../shared/events.js'
import { enter, problem } from '../../shared/protocol.js'
import { catalog } from '../platform/models.js'
import { Deliveries } from '../delivery/queue.js'
import type { Services } from '../platform/types.js'
import { EventScope, type Binding } from './scope.js'
import { Executor, HandlerException, type Logger } from './execute.js'
import type {DebugLogs} from '../diagnostics/logs.js'
import type {Notifications} from '../diagnostics/notifications.js'
import type {Store} from '../workspace/store.js'

const returned=z.object({type:z.literal('prompt.beforeSend'),text:z.string().max(1048576)})
const submitted=z.object({type:z.literal('input.beforeSubmit'),text:z.string().max(1048576),mode:z.enum(['queue','steer'])})

export class Runtime {
  private readonly lifetime=new AbortController()
  private readonly executor:Executor
  readonly deliveries:Deliveries
  private providers?:ReturnType<typeof catalog>
  private stats=new Metrics()
  private observers=new Observers(this.stats,message=>this.logger.warn(message))
  inspect(c:Extract<RequestData,{action:'metrics'|'variables'|'reset'|'logging'|'settings'}>){
    if(c.action==='variables')return this.storage.variables()
    if(c.action==='reset')return this.storage.reset(c.entries,this.lifetime.signal)
    if(c.action==='metrics')return this.stats.view(this.observers.pending)
    return this.logs.settings(c.action==='logging'?c:undefined)
  }
  constructor(private readonly store:Store,private readonly logger:Logger,readonly notifications:Notifications,
    readonly logs:DebugLogs,private readonly services:Services={}) {
    store.onPurge=id=>this.storage.purge(id,this.lifetime.signal)
    store.onDisabled=target=>this.observe({type:'workspace.disabled',workspaceId:target.id,
      name:target.name,timestamp:Date.now()},{target})
    this.deliveries=new Deliveries(e=>logger.warn(problem(e)))
    this.executor=new Executor(store,logger,notifications,logs,services)
  }
  dispose() {
    this.lifetime.abort();this.deliveries.dispose();this.store.dispose();this.notifications.dispose();this.logs.dispose()
  }
  reconcileSessions(stat:(id:string)=>Promise<unknown>) {
    return this.executor.storage.reconcile(stat,this.lifetime.signal)
  }
  get sandbox(){return this.services.sandbox}
  get storage(){return this.executor.storage}
  invalidateModels() {this.providers=undefined}
  agent(id:string) {return this.services.agents?.get(id)}
  has(type:EventName) {return this.store.has(type)}
  // Observers are ordered, bounded and never block the DSH publication stack.
  observe(event:ScriptEvent,source:Binding={}) {
    if (this.lifetime.signal.aborted) return
    const targets=this.store.targets(event.type)
    if (!targets.length) return
    const session=source.session??source.agent?.session
    const seq=session?.seq
    this.observers.submit('sessionId' in event?event.sessionId:'',event.type,()=>this.run(event,undefined,source,seq,targets))
  }

  async run<E extends ScriptEvent>(original:E,cancel?:AbortSignal,source:Binding={},seq?:number,
    queued?:ReturnType<Store['targets']>):Promise<E|null> {
    await this.store.ready
    const signal=cancel?AbortSignal.any([cancel,this.lifetime.signal]):this.lifetime.signal
    const targets=queued??this.store.targets(original.type)
    if (signal.aborted || !targets.some(target=>!target.generation.aborted)) return original
    const scope=new EventScope(this.services,original,source,seq)
    const {agent,root,blocks,sid}=scope
    const history=await scope.history
    const providers=await (this.providers??=catalog(this.services.llm,this.lifetime.signal).catch(error=>{
      this.logger.warn(problem(error));this.invalidateModels();return []
    }))
    let current=original
    for (const {ws,generation} of targets) {
      if (generation.aborted) continue
      for (const hook of ws.hooks) {
        if (!hook.enabled || hook.event!==original.type || (source.hookId && source.hookId!==hook.id)) continue
        if (signal.aborted) return current
        if(!scope.permits(hook)){this.stats.record(ws,hook,root,'',Date.now(),'跳过：不在作用范围');continue}
        const build=this.store.prepare(ws.id,hook)
        if (!build || build.signal!==generation) continue
        const running=AbortSignal.any([signal,build.signal])
        const start=Date.now(),before=JSON.stringify(current)
        this.store.triggered.set(ws.id,start)
        let runId='',outcome='完成',failure:unknown
        try {
          const snapshot=scope.forHook(ws,hook,current,providers,history)
          snapshot.settings=build.settings;runId=snapshot.id
          const {value,plan}=await this.executor.execute(ws,hook,current,snapshot,build.code,running)
          if (running.aborted || !canSubmit(current.type) || !this.store.active(ws.id,hook)) continue
          if (value===null) {
            outcome=plan?'替换':'拦截'
            if (plan===undefined) return null
            // The handler already intercepted the original. Admission cannot undo that decision.
            try {
              if (!snapshot.canSend||!source.stage||!agent) throw Error('DELIVERY_UNAVAILABLE')
              // The HTTP request ends before confirmation or after_success delivery. Only the
              // activation that issued the intent can authorize a later send.
              const valid=()=>!generation.aborted && this.store.active(ws.id,hook)
              const commit=await this.deliveries.prepare(agent,root,plan,blocks,this.services.attachments,running,snapshot,valid)
              if (running.aborted || !valid()) continue
              source.stage(commit)
            } catch (error) {
              if (build.signal.aborted) continue
              if (!signal.aborted) {
                const reason=error instanceof z.ZodError?'INVALID_DELIVERY':problem(error)
                const detail=reason==='MODEL_NO_IMAGE'?'当前模型不支持图片（MODEL_NO_IMAGE）':reason
                const message=`替换投递失败：${detail}`
                this.logs.append(ws,hook,'runtime','error',message,sid)
                this.logger.warn(`${ws.name} / ${hook.name}: ${message}`)
                if (sid) this.notifications.send(sid,{level:'error',text:message.slice(0,500),holdMs:8000})
                source.reject?.(message)
              }
            }
            return null
          }
          if (current.type==='command.invoked') {
            const rejection=z.object({kind:z.literal('error'),text:z.string().min(1).max(4096)}).parse(value)
            source.reject?.(rejection.text);return current
          }
          if (current.type==='prompt.beforeSend') current={...current,text:returned.parse(value).text}
          else {
            const {text,mode}=current.type==='input.enter'?enter.parse(value):submitted.parse(value)
            current={...current,text,mode}
          }
        } catch (error) {
          if (!running.aborted) {
            outcome='异常';failure=error
            const reason=error instanceof z.ZodError?`返回值不符合 ${hook.event} 约定：${error.issues[0]?.path.join('.') || '应返回事件或 null'}`:problem(error)
            this.logs.append(ws,hook,'runtime','error',reason,sid)
            this.logger.warn(`${ws.name} / ${hook.name}: ${reason}`)
            if (!(error instanceof HandlerException)) await this.store.disable(ws.id,hook,reason,build.signal)
          }
        } finally {
          if(running.aborted)outcome='已取消'
          else if(outcome==='完成'&&before!==JSON.stringify(current))outcome='改写'
          const count=this.stats.record(ws,hook,root,runId,start,outcome,this.store.version(ws.id))
          if(hook.rules?.failLimit&&count>=hook.rules.failLimit&&failure instanceof HandlerException)
            await this.store.disable(ws.id,hook,'连续异常 '+count+' 次，已停用',build.signal)
        }
      }
    }
    return current
  }

  async compose(event:EventOf<'input.beforeSubmit'>,signal:AbortSignal) {
    const {sessionId,submissionId,source,timestamp,attachmentCount}=event
    if (!this.deliveries.claim('input:'+sessionId+':'+submissionId)) return null
    const agent=this.agent(sessionId)
    let ticket:string|undefined
    const binding:Binding={human:true,root:submissionId,agent}
    // Draft-local receipt IDs are never treated as durable attachments.
    if (agent&&!attachmentCount) binding.stage=commit=>{ticket=this.deliveries.ticket(agent,commit)}
    let {text,mode}=event
    if (source==='enter') {
      const result=await this.run({type:'input.enter',sessionId,timestamp,text,mode,attachmentCount},signal,binding)
      if (result===null) return ticket?{ticket}:null
      ;({text,mode}=result)
    } else this.observe({type:'input.sendClicked',sessionId,timestamp,text,mode,attachmentCount},binding)
    const result=await this.run({...event,text,mode},signal,binding)
    return result?{text:result.text,mode:result.mode}:ticket?{ticket}:null
  }
}
