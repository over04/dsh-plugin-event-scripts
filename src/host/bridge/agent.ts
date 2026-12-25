import type {Runtime} from '../runtime/dispatch.js'
import type {EventOf} from '../../shared/hooks.js'
import {record,str,count} from '../platform/records.js'
import {usageOf} from '../platform/usage.js'
import { DeferredSubmissions } from '../delivery/deferred.js'
import {CommandFeed} from './commands.js'
import { SessionActivity } from './session-activity.js'
import {TurnFeed} from './turn-feed.js'
import {plugin,problem} from '../../shared/protocol.js'
import type { Agent, AgentEvents, Dispose, Message, SignalMap } from '../platform/types.js'
import { textOf, updateText, userMessage } from './messages.js'

export function listen(ctx:AgentEvents,runtime:Runtime,warn:(error:unknown)=>void,policy:import('../skill/policy.js').ScriptPolicy) {
  let active=true
  const commands=new CommandFeed()
  const compactions=new WeakMap<object,number>()
  const deferred=new DeferredSubmissions(warn)
  const feeds=new Map<string,TurnFeed>()
  const sessions=new Map<string,SessionActivity>()
  function activity(agent:Agent) {
    let state=sessions.get(agent.id)
    if (!state) {state=new SessionActivity(runtime,agent);sessions.set(agent.id,state)}
    return state
  }
  const pending=new Map<string,{turn:number;step:number;ids:Set<string>;messages:Message[]}>()
  const release=(id:string)=>{feeds.get(id)?.stream.close();feeds.delete(id);pending.delete(id)}
  const base=(agent:Agent)=>({sessionId:agent.id,timestamp:Date.now()})
  const subscriptions:Dispose[]=[]
  function on<K extends keyof SignalMap>(event:K,fn:(...args:SignalMap[K])=>void) {
    subscriptions.push(ctx.on(event,(...args)=>{if (active) try {fn(...args)} catch(error) {warn(error)}}))
  }
  on('llm/models-updated',()=>runtime.invalidateModels())
  on('llm/adapters-updated',()=>runtime.invalidateModels())
  on('agent/created',({agent,source})=>{
    release(agent.id);sessions.delete(agent.id);deferred.release(agent)
    runtime.observe({type:'agent.created',...base(agent),agentId:agent.id,source},{agent})
  })
  on('agent/disposed',({agent})=>{
    policy.release(agent.id);release(agent.id);sessions.delete(agent.id);deferred.release(agent);runtime.deliveries.release(agent)
    runtime.observe({type:'agent.disposed',...base(agent),agentId:agent.id},{agent})
  })
  on('agent/status',({agent,status})=>{
    activity(agent).status(status)
  })
  on('agent/error',({agent,turn,step,error})=>{
    if (feeds.get(agent.id)?.turn===turn) runtime.observe({type:'agent.error',...base(agent),turn,step,message:problem(error)},{agent})
  })
  on('agent/turn-stopping',({agent,turn})=>{
    if (feeds.get(agent.id)?.turn===turn) runtime.observe({type:'agent.turnStopping',...base(agent),turn},{agent})
  })
  on('agent/inbox/inserted',({agent,message})=>{
    if (!userMessage(message)) return
    const index=agent.inbox.nextTurn.findIndex(m=>m.id===message.id)
    runtime.observe({type:'inbox.inserted',...base(agent),messageId:message.id,queue:index<0?'steer':'queue',
      position:index<0?agent.inbox.nextStep.findIndex(m=>m.id===message.id):index},{agent,root:message.id})
  })
  on('agent/inbox/claimed',({agent,message,turn})=>{
    runtime.deliveries.claimed(agent,message.id,turn)
    if (userMessage(message)) runtime.observe({type:'inbox.claimed',...base(agent),messageId:message.id,turn},{agent,root:message.id})
  })
  on('agent/inbox/discarded',({agent,message})=>{
    runtime.deliveries.discarded(message.id)
    if (userMessage(message)) runtime.observe({type:'inbox.discarded',...base(agent),messageId:message.id},{agent,root:message.id})
  })
  subscriptions.push(ctx.on('agent/pre-step',async (input,next)=>{
    const {agent,turn,step,signal}=input
    const sessionId=agent.id
    for(const msg of input.messages)if(userMessage(msg))policy.prompt(agent.id,textOf(msg))
    pending.delete(sessionId)
    const fresh=new Set(input.messages.filter(m=>userMessage(m)&&m.content.length).map(m=>m.id))
    const derived=input.messages.some(m=>m.source.kind===plugin)
    for (const m of input.messages) if (m.source.kind===plugin) runtime.deliveries.claimed(agent,m.id,turn)
    if (feeds.get(sessionId)?.turn!==turn || (derived && !fresh.size)) release(sessionId)
    const [root]=fresh
    if (root) {
      const session=activity(agent)
      session.admit(root)
      if (!feeds.has(sessionId)) feeds.set(sessionId,new TurnFeed(runtime,agent,turn,root,session))
    }
    feeds.get(sessionId)?.proposed(step,[...fresh],input.modelSelection)
    const decision=await next()
    if (!active||decision.kind!=='enter'||!fresh.size||signal.aborted) return decision
    const messages:Message[]=[], staged:(()=>void)[]=[]
    const accepted=new Set<string>()
    let dropped=0
    for (const msg of decision.messages) {
      if (!fresh.has(msg.id)||!userMessage(msg)) {messages.push(msg);continue}
      const event:EventOf<'prompt.beforeSend'>={type:'prompt.beforeSend',sessionId,turn,step,messageId:msg.id,text:textOf(msg),timestamp:Date.now()}
      const result=await runtime.run(event,signal,{human:true,agent,root:msg.id,locked:input.modelSelection,blocks:msg.content,stage:commit=>staged.push(commit)}).catch(e=>{warn(e);return event})
      if (result===null) {dropped++;continue}
      accepted.add(msg.id)
      messages.push(updateText(msg,result.text))
    }
    if (!active||signal.aborted) return decision
    const empty=dropped>0&&!accepted.size&&input.messages.every(userMessage)
    // A cleared first step parks rc.4, even if accepted replacements remain in the inbox.
    const wake=empty && step===1 && !!(agent.wake??agent.wakeDriver)
    if (staged.length || wake) deferred.schedule(agent,{signal,commits:staged,wake})
    if (empty) return {...decision,messages:[]}
    if (accepted.size) pending.set(sessionId,{turn,step,ids:accepted,messages:[]})
    return {...decision,messages}
  }))
  on('session/event',(session,event)=>{
    if(event.type.startsWith('compaction/')&&(event.seq===undefined||event.seq>(compactions.get(session)??-1))){
      if(event.seq!==undefined)compactions.set(session,event.seq)
      const d=record(event.data),compactionId=str(d.compactionId),sessionId=session.id
      const fact={sessionId,timestamp:Date.now(),compactionId},source={session,root:compactionId}
      if(event.type==='compaction/start')runtime.observe({...fact,type:'compaction.started'},source)
      if(event.type==='compaction/summary'&&d.usage){
        const usage=usageOf(d.usage),info={requestId:sessionId+':compact:'+compactionId,usage,provider:str(d.provider)||null,model:str(d.model)||null}
        runtime.observe({...fact,...info,type:'usage.compactionRecorded',beforeTokens:count(d.shadowedTokenCount),afterTokens:usage.output_tokens},source)
        runtime.observe({...fact,...info,type:'usage.requestRecorded',kind:'compaction'},source)
      }
      if(event.type==='compaction/end'){
        const error=str(d.error)
        if(!error)runtime.observe({...fact,type:'compaction.completed'},source)
        else runtime.observe({...fact,type:/abort|cancel|取消|中止/i.test(error)?'compaction.cancelled':'compaction.failed',error},source)
      }
    }
    commands.observe(runtime,session.id,event)
    runtime.deliveries.observe(session.id,event)
    const batch=pending.get(session.id)
    const user=event.type==='user/message' && userMessage(event.data) && batch?.ids.delete(event.data.id)?event.data:undefined
    if (user) batch?.messages.push(user)
    const feed=feeds.get(session.id)
    if (feed) feed.append(session,event,user)
    else if (event.type==='request/context') sessions.get(session.id)?.updateLimit(record(event.data).contextWindow)
    if (event.type==='step/end') pending.delete(session.id)
    if (event.type==='turn/end') release(session.id)
  })
  on('agent/assistant-stream',({agent,frame})=>{
    feeds.get(agent.id)?.stream.frame(frame)
    if (frame.type!=='start') return
    const batch=pending.get(agent.id)
    if (!batch || batch.step!==frame.step || batch.turn!==frame.turn) return
    pending.delete(agent.id)
    for (const msg of batch.messages) runtime.observe({type:'prompt.afterSend',...base(agent),
      turn:batch.turn,step:batch.step,messageId:msg.id,text:textOf(msg)},{human:true,agent,root:msg.id})
  })
  return ()=>{
    active=false
    deferred.dispose();sessions.clear()
    for (const dispose of subscriptions.reverse()) dispose()
    for (const id of feeds.keys()) release(id)
    pending.clear()
  }
}
