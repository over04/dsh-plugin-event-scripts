import type { ScriptEvent } from '../../shared/hooks.js'
import { record, str } from '../platform/records.js'
import { usageOf } from '../platform/usage.js'

type Fact<T> = T extends {sessionId:string} ? Omit<T,'sessionId'|'timestamp'> : never
interface Stream {
  id:string; first:boolean; step:number; seq:number; index:number; delta:string; timer?:ReturnType<typeof setTimeout>
}

type StreamFact = Fact<Extract<ScriptEvent, {attemptId:string}>>

export class StreamFeed {
  private stream?:Stream
  constructor(private turn:number,private emit:(fact:StreamFact)=>void,private wantsText:()=>boolean) {}

  private flush(s:Stream) {
    clearTimeout(s.timer);s.timer=undefined
    if (s.delta) this.emit({type:'stream.textDelta',turn:this.turn,step:s.step,attemptId:s.id,index:s.index,seq:s.seq,delta:s.delta})
    s.delta=''
  }
  frame(frame:Record<string,unknown>) {
    const attemptId=str(frame.attemptId), turn=this.turn
    if (!attemptId) return
    if (frame.type==='start'&&frame.turn===turn&&typeof frame.step==='number') {
      if (this.stream?.id===attemptId) return
      if (this.stream) this.flush(this.stream)
      this.stream={id:attemptId,first:true,step:frame.step,index:0,seq:-1,delta:''}
      this.emit({type:'stream.started',turn,step:frame.step,attemptId});return
    }
    const s=this.stream
    if (!s||s.id!==attemptId) return
    const at={turn,step:s.step,attemptId}
    if (frame.type==='end') {
      this.flush(s);this.stream=undefined
      const outcome=record(frame.outcome)
      if (outcome.kind==='committed'&&typeof outcome.seq==='number') this.emit({type:'stream.committed',...at,eventType:str(outcome.eventType),seq:outcome.seq})
      else this.emit({type:'stream.abandoned',...at})
      return
    }
    if (frame.type!=='chunk'||typeof frame.index!=='number'||frame.index<=s.seq) return
    const chunk=record(frame.chunk)
    const index=typeof chunk.index==='number'?chunk.index:0
    if (chunk.type!=='text-delta'||s.index!==index) this.flush(s)
    s.seq=frame.index;s.index=index
    switch (chunk.type) {
      case 'text-delta': {
        const delta=str(chunk.text)
        if (!delta) break
        if (s.first) {s.first=false;this.emit({type:'assistant.firstText',...at,delta})}
        if (this.wantsText()) {
          s.delta+=delta
          if (s.delta.length>=65536) this.flush(s)
          else s.timer??=setTimeout(()=>this.flush(s),100)
        }
        break
      }
      case 'block-start': this.emit({type:'stream.blockOpened',...at,index,blockType:str(chunk.blockType)});break
      case 'block-end': this.emit({type:'stream.blockClosed',...at,index,blockType:str(record(chunk.block).type)});break
      case 'tool-call-delta': this.emit({type:'stream.toolArgsDelta',...at,index,callId:str(chunk.id),bytes:Buffer.byteLength(str(chunk.argumentsDelta))});break
      case 'usage': this.emit({type:'stream.usage',...at,usage:usageOf(chunk.usage)});break
      case 'finish': this.emit({type:'stream.finish',...at,reason:str(chunk.reason)||str(record(chunk.reason).kind)});break
    }
  }
  close() { if (this.stream) clearTimeout(this.stream.timer);this.stream=undefined }
}
