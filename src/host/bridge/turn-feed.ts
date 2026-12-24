import type { Agent, Message, SessionLog, LogEvent } from '../platform/types.js'
import type {Runtime} from '../runtime/dispatch.js'
import type {ScriptEvent,Usage} from '../../shared/hooks.js'
import { record, str, textOfRecord } from '../platform/records.js'
import { committedUsage, sumUsage } from '../platform/usage.js'
import type { SessionActivity } from './session-activity.js'
import { StreamFeed } from './stream-feed.js'

type Fact<T> = T extends {sessionId:string} ? Omit<T,'sessionId'|'timestamp'> : never

/** Created only for an admitted human input. Tool continuations retain this turn identity. */
export class TurnFeed {
  readonly stream:StreamFeed
  private step=0
  private start=0
  private calls:string[]=[]
  private failed:string[]=[]
  private usage:(Usage|null)[]=[]
  private totals:Usage[]=[]
  private attempts=0
  private request(d:Record<string,unknown>,seq?:number){
    const usage=committedUsage(d), attempt=this.attempts++
    this.usage.push(usage)
    if(!usage)return
    const route=record(record(d.message).source),locked=record(this.locked)
    this.emit({type:'usage.requestRecorded',requestId:this.agent.id+':'+(seq??[this.turn,this.step,attempt].join(':')),kind:attempt?'retry':'normal',
      provider:str(route.provider)||str(locked.provider)||null,model:str(route.model)||str(locked.model)||null,usage})
  }
  private lastSeq=-1
  private locked?:unknown
  private session?:SessionLog
  constructor(private runtime:Runtime,readonly agent:Agent,readonly turn:number,readonly root:string,private activity:SessionActivity) {
    this.stream=new StreamFeed(turn, fact=>this.emit(fact), ()=>runtime.has('stream.textDelta'))
    this.emit({type:'turn.started',turn})
  }
  private emit(fact:Fact<ScriptEvent>) {
    this.runtime.observe({...fact,timestamp:Date.now(),sessionId:this.agent.id},{human:true,agent:this.agent,session:this.session,root:this.root,locked:this.locked})
  }
  proposed(step:number, messageIds:string[], locked?:unknown) {
    this.locked=locked
    this.emit({type:'step.proposed',turn:this.turn,step,messageIds})
  }
  append(session:SessionLog, event:LogEvent, user?:Message) {
    if (event.seq!==undefined && event.seq<=this.lastSeq) return
    this.lastSeq=event.seq??this.lastSeq
    this.session=session
    const d=record(event.data), turn=this.turn
    if (typeof d.turn==='number'&&d.turn!==turn) return
    const step=typeof d.step==='number'?d.step:this.step
    const at={turn,step}
    const m=record(d.message), messageId=str(m.id)
    switch (event.type) {
      case 'step/start':
        this.step=step;this.start=Date.now();this.calls=[];this.failed=[];this.usage=[];this.attempts=0
        this.emit({type:'step.started',...at});break
      case 'user/message':
        if (user) this.emit({type:'message.userCommitted',messageId:user.id,text:textOfRecord(d),
          attachmentIds:user.content.map(b=>str(record(b.attachment).attachmentId)).filter(Boolean)})
        break
      case 'assistant/attempt':
        this.request(d,event.seq)
        this.emit({type:'assistant.attemptRecorded',...at,seq:event.seq??0});break
      case 'assistant/message': {
        const text=textOfRecord(m)
        this.request(d,event.seq)
        this.emit({type:'message.assistantCommitted',...at,messageId,text,interrupted:d.interrupted===true})
        if (text) this.emit({type:d.interrupted?'assistant.interrupted':'assistant.textCompleted',...at,messageId,text})
        const calls=Array.isArray(m.content)?m.content.map(record).filter(b=>b.type==='tool-call'):[]
        if (calls.length) this.emit({type:'assistant.toolCallsReady',...at,messageId,callIds:calls.map(c=>str(c.id)),names:calls.map(c=>str(c.name))})
        break
      }
      case 'system/message': case 'developer/message':
        this.emit({type:event.type==='system/message'?'message.systemChanged':'message.developerChanged',...at,messageId});break
      case 'tool/call':
        this.calls.push(str(d.callId))
        this.emit({type:'tool.requested',...at,callId:str(d.callId),name:str(d.name)});break
      case 'tool/result': {
        const callId=str(record(m.source).callId), isError=m.isError===true
        if (isError) this.failed.push(callId)
        this.emit({type:'message.toolCommitted',...at,messageId,callId,isError})
        this.emit({type:'tool.settled',...at,callId,isError});break
      }
      case 'request/header':
        this.emit({type:'request.headerChanged',...at,reason:str(d.reason),startsSeries:d.startsSeries===true});break
      case 'request/context': {
        const {previous,next}=this.activity.updateLimit(d.contextWindow)
        this.emit({type:'request.contextChanged',...at,provider:str(d.provider),model:str(d.model),contextLimit:next})
        if (next && previous && next!==previous) this.emit({type:'model.capacityChanged',oldLimit:previous,newLimit:next})
        break
      }
      case 'step/end': {
        if (this.calls.length) this.emit({type:'tool.groupEnded',...at,callIds:this.calls,failedIds:this.failed})
        const usage=sumUsage(this.usage)
        this.totals.push(usage)
        if (this.usage.some(Boolean)) this.emit({type:'usage.stepRecorded',...at,usage})
        this.emit({type:'step.ended',...at,durationMs:Math.max(0,Date.now()-this.start)});break
      }
      case 'turn/end': {
        const reason=str(record(d.reason).kind)
        const type=reason==='completed'?'turn.completed':reason==='aborted'?'turn.cancelled':reason==='blocked'?'turn.blocked':
          reason==='error'?'turn.failed':reason==='max-tokens'?'turn.limitReached':'turn.interrupted'
        const usage=sumUsage(this.totals)
        this.emit({type:'usage.turnSummed',turn,usage,partial:usage.partial})
        this.emit({type,turn,reason,stepCount:this.step})
      }
    }
  }
}
