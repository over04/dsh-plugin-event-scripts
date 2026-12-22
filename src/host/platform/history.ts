import type { ScriptEvent, ModelRef } from '../../shared/hooks.js'
import type { History } from '../../shared/wire.js'
import type { LogEvent } from './types.js'
import { record, count, textOfRecord } from './records.js'
import { selection } from './models.js'
import { usageOf, committedUsage, sumUsage } from './usage.js'

// Snapshots are read once per event, never emitted as another event stream.
export function historyOf(events:readonly LogEvent[], event:ScriptEvent, selected:ModelRef|null):History {
  const turns:History['turns']=[], messages:History['messages']=[]
  const index=new Map<number,typeof turns[number]>()
  let model:ModelRef|null=null, limit:number|null=null, remaining=512*1024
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
  let active:History['turns'][number]['steps'][number] | undefined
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
  if ('turn' in event) {
    turn(event.turn)
    if ('step' in event) {
      const s=step(event.turn,event.step)
      if (event.type==='step.proposed'||event.type==='step.started'||event.type==='prompt.beforeSend') s.model=selected??s.model
      else s.model??=selected
      if ('attemptId' in event) {
        const last=s.attempts.at(-1)
        if (event.type==='stream.committed' && last?.id===String(event.seq)) last.id=event.attemptId
        else s.attempts.push({id:event.attemptId,usage:event.type==='stream.usage'?event.usage:null})
      }
    }
  }
  if (event.type==='prompt.afterSend'&&!messages.some(m=>m.id===event.messageId)) messages.push({id:event.messageId,role:'user',seq:0,text:event.text})
  for (const t of turns) {
    for (const s of t.steps) s.usage=sumUsage(s.attempts.map(a=>a.usage))
    t.usage=sumUsage(t.steps.map(s=>s.usage))
  }
  return {turns,messages,limit,usage:sumUsage(turns.map(t=>t.usage))}
}
