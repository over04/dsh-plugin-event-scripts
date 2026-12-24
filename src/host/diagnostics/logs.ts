import {readFile,unlink} from 'node:fs/promises'
import {join} from 'node:path'
import {dshPath} from '@deepseek-ai/dsh-home-paths'
import {replace} from '../workspace/files.js'
import {plugin,logFrame, type Hook, type LogRecord, type Workspace } from '../../shared/protocol.js'

const encoder = new TextEncoder()
type Origin = Pick<Workspace, 'id' | 'name'>

/** Owner-only, bounded history. Never store the prompt, the result or the script context. */
export class DebugLogs {
  private records:LogRecord[] = []
  private errors:LogRecord[]=[]
  private sequence = 0
  private limit=500
  private overflow=0
  private until=0
  private expires?:ReturnType<typeof setTimeout>
  private file=join(dshPath('data',plugin),'debug-session.json')
  private writes:Promise<unknown>=Promise.resolve()
  private closed=false
  async resume(){
    try{
      const data=JSON.parse(await readFile(this.file,'utf8'))
      if(this.closed)return
      const {records,limit}=logFrame.parse(data)
      if(!Number.isFinite(data.until)||data.until<=Date.now()||data.until>Date.now()+86400000){await unlink(this.file);return}
      this.until=data.until;this.limit=Math.min(5000,Math.max(100,limit??500))
      this.records=records.concat(this.records).slice(-this.limit).map(r=>({...r,seq:++this.sequence}))
      this.schedule();this.generation++;this.broadcast()
    }catch(e){if(!(e instanceof Error&&'code'in e&&e.code==='ENOENT'))this.overflow++}
  }
  private persist(){
    const until=this.until
    this.writes=this.writes.then(()=>until>Date.now()?replace(this.file,JSON.stringify({until,limit:this.limit,reset:true,records:this.records})):unlink(this.file).catch(()=>{})).catch(()=>{this.overflow++})
  }
  private schedule(){
    clearTimeout(this.expires)
    if(this.until>Date.now())this.expires=setTimeout(()=>{this.until=0;this.persist()},this.until-Date.now()).unref()
  }
  settings(c?:{minutes:number;limit:number}){
    if(c){this.limit=c.limit;this.records=this.records.slice(-this.limit);this.generation++;this.until=c.minutes?Date.now()+c.minutes*60000:0;this.schedule();this.persist();this.broadcast()}
    return {limit:this.limit,until:this.until,overflow:this.overflow,errors:this.errors.slice().reverse()}
  }
  private generation = 0
  private clients = new Map<() => void, () => void>()
  private timer?:ReturnType<typeof setTimeout>

  append(ws:Origin, hook:Hook, source:LogRecord['source'], level:LogRecord['level'], text:string, sessionId?:string) {
    const last=this.records.at(-1)
    if(level==='error'&&last?.level===level&&last.text===text&&last.hookId===hook.id&&last.sessionId===sessionId&&Date.now()-last.time<5000){
      last.repeats=(last.repeats??1)+1;last.time=Date.now();this.generation++
    }else this.records.push({seq:++this.sequence, time:Date.now(), workspaceId:ws.id, workspace:ws.name, hookId:hook.id,
      hook:hook.name, entry:hook.entry, event:hook.event, source, level, sessionId, text:text.slice(0,4096)})
    const latest=this.records.at(-1)
    if(level==='error'&&latest&&latest!==this.errors.at(-1)){this.errors.push(latest);if(this.errors.length>100)this.errors.shift()}
    if (this.records.length > this.limit){this.records.shift();this.overflow++}
    if ((this.clients.size||this.until) && !this.timer) this.timer = setTimeout(() => {
      this.timer = undefined
      if(this.until)this.persist()
      this.broadcast()
    }, 40)
  }

  private broadcast() { for (const send of this.clients.keys()) send() }
  clear(workspace?:string,hook?:string) {
    this.records=this.records.filter(r=>(workspace&&r.workspaceId!==workspace)||(hook&&r.hookId!==hook))
    this.errors=this.errors.filter(r=>(workspace&&r.workspaceId!==workspace)||(hook&&r.hookId!==hook))
    if(!workspace&&!hook)this.overflow=0
    if(this.until)this.persist()
    this.generation++
    this.broadcast()
  }

  open(signal:AbortSignal) {
    let generation = -1, cursor = 0
    let send:() => void, detach:() => void
    const stream = new ReadableStream<Uint8Array>({
      start: controller => {
        const close = () => { detach(); controller.close() }
        send = () => {
          if ((controller.desiredSize ?? 0) <= 0) return
          const reset = generation !== this.generation || cursor < this.sequence - this.records.length
          if (!reset && cursor === this.sequence) return
          const records = reset ? this.records : this.records.slice(cursor - this.sequence)
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({reset,records,limit:this.limit,overflow:this.overflow})}\n\n`))
          cursor = this.sequence
          generation = this.generation
        }
        detach = () => { this.clients.delete(send); signal.removeEventListener('abort', close) }
        if (signal.aborted) return close()
        this.clients.set(send,close)
        signal.addEventListener('abort',close,{once:true})
        send()
      },
      pull: () => send(),
      cancel: () => detach(),
    })
    return new Response(stream,{headers:{'Content-Type':'text/event-stream','Cache-Control':'no-store'}})
  }

  dispose() {
    this.closed=true;clearTimeout(this.expires);clearTimeout(this.timer)
    for (const close of this.clients.values()) close()
    if(this.until)this.persist()
  }
}
