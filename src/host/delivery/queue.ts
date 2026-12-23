import {randomUUID} from 'node:crypto'
import type { Snapshot } from '../../shared/wire.js'
import {plugin} from '../../shared/protocol.js'
import type { Agent, Message, Block, LogEvent, AttachmentService } from '../platform/types.js'
import { record } from '../platform/records.js'
import { canReplace, materialize, intent } from './materialize.js'

interface Chain { agent:Agent; messages:Message[]; turn?:number; committed:boolean; answered:boolean; current:()=>boolean }
export class Deliveries {
  private pending=new Map<string, Chain>()
  private tickets=new Map<string,{agent:Agent;commit:()=>void;timer:ReturnType<typeof setTimeout>}>()
  private closed=false
  private disposed=new WeakSet<Agent>()
  private used=new Map<string,number>()
  constructor(private readonly warn:(error:unknown)=>void) {}
  claim(key:string) {
    const now=Date.now()
    for (const [id,until] of this.used) { if (until>now) break; this.used.delete(id) }
    if (this.used.has(key)) return false
    // Evict the oldest receipt rather than classifying every new submission as a replay.
    if (this.used.size>=8192) this.used.delete(this.used.keys().next().value!)
    this.used.set(key,now+3600000); return true
  }
  ticket(agent:Agent,commit:()=>void) {
    if (this.closed||this.tickets.size>=128) throw Error('DELIVERY_BUSY')
    const id=randomUUID()
    const timer=setTimeout(()=>this.tickets.delete(id),30000)
    timer.unref();this.tickets.set(id,{agent,commit,timer});return id
  }
  accept(id:string,agent?:Agent) {
    const entry=this.tickets.get(id)
    if (!entry||entry.agent!==agent||this.closed) throw Error('DELIVERY_EXPIRED')
    this.tickets.delete(id);clearTimeout(entry.timer);entry.commit()
  }
  async prepare(agent:Agent,root:string,payload:unknown,blocks:readonly Block[],
    service:AttachmentService|undefined,signal:AbortSignal,snapshot:Pick<Snapshot,'providers'|'model'>,current:()=>boolean) {
    const plan=intent.parse(payload)
    if (plan.messages.some(parts=>parts.some(p=>typeof p==='object' && p.type==='image'))) {
      const selected=snapshot.model
      const provider=snapshot.providers.find(p=>p.id===selected?.provider_id)
      const model=provider?.models.find(m=>m.model_id===selected?.model_id)
      if (!model?.modalities?.includes('image')) throw Error('MODEL_NO_IMAGE')
    }
    if (!canReplace(agent,blocks)||(plan.mode==='steer'&&!agent.steer)) throw Error('DELIVERY_UNAVAILABLE')
    const messages=await materialize(plan,blocks,root,service,signal)
    return ()=>{
      if (!current()) throw Error('DELIVERY_EXPIRED')
      if (this.closed || !this.claim('commit:'+root)) throw Error('DUPLICATE_SUBMISSION')
      if (plan.mode==='steer') agent.steer!(messages[0])
      else if (plan.dispatch_policy==='after_success') this.next({agent,messages,committed:false,answered:false,current})
      else for (const message of messages) agent.followup!(message)
    }
  }
  private next(chain:Chain) {
    if (this.closed || !chain.current()) return
    const message=chain.messages.shift()
    if (!message) return
    chain.turn=undefined;chain.committed=false;chain.answered=false
    if (chain.messages.length) this.pending.set(message.id,chain)
    try { chain.agent.followup!(message) } catch (error) {this.pending.delete(message.id);throw error}
  }
  claimed(agent:Agent,id:string,turn:number) {
    const chain=this.pending.get(id)
    if (chain && chain.agent.id===agent.id && !this.disposed.has(chain.agent)) chain.turn=turn
  }
  discarded(id:string) {this.pending.delete(id)}
  observe(sessionId:string,event:LogEvent) {
    const d=record(event.data)
    for (const [id,c] of this.pending) {
      if (!c.current()) {this.pending.delete(id);continue}
      if (sessionId!==c.agent.id || c.turn===undefined) continue
      if (event.type==='user/message' && d.id===id && record(d.source).kind===plugin) c.committed=true
      if (c.turn!==d.turn) continue
      if (event.type==='assistant/message' && c.committed && !d.interrupted) c.answered=true
      if (event.type!=='turn/end') continue
      this.pending.delete(id)
      if (record(d.reason).kind==='completed' && c.answered) {
        // rc.4 publishes turn/end before its driver releases the current turn.
        // A microtask here races the final inbox check and can park the next item.
        void c.agent.whenIdle().then(()=>{
          if (this.closed || this.disposed.has(c.agent)) return
          this.next(c)
        }).catch(this.warn)
      }
    }
  }
  release(agent:Agent) {
    this.disposed.add(agent)
    for (const [id,c] of this.pending) if (c.agent===agent) this.pending.delete(id)
    for (const [id,c] of this.tickets) if (c.agent===agent) {clearTimeout(c.timer);this.tickets.delete(id)}
  }
  dispose() {
    this.closed=true
    for (const c of this.tickets.values()) clearTimeout(c.timer)
    this.tickets.clear();this.pending.clear();this.used.clear()
  }
}
