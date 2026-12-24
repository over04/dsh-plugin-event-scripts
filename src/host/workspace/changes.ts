import { watch, type FSWatcher } from 'node:fs'
import { join } from 'node:path'

// Invalidation only: never send source or workspace metadata over the event stream.
export class Changes {
  private clients=new Map<ReadableStreamDefaultController<Uint8Array>,()=>void>()
  private timer?:ReturnType<typeof setTimeout>
  private watcher?:FSWatcher
  private frame=new TextEncoder().encode('data: refresh\n\n')
  constructor(private root:string,private warn:(error:unknown)=>void,private touch:(id:string)=>void) {}
  publish=()=>{
    if (!this.clients.size || this.timer) return
    this.timer=setTimeout(()=>{
      this.timer=undefined
      for (const c of this.clients.keys()) if ((c.desiredSize??0)>0) c.enqueue(this.frame)
    },100)
  }
  open(signal:AbortSignal) {
    let detach:()=>void
    const stream=new ReadableStream<Uint8Array>({
      start:c=>{
        const close=()=>{detach();c.close()}
        detach=()=>{
          this.clients.delete(c);signal.removeEventListener('abort',close)
          if (!this.clients.size) {this.watcher?.close();this.watcher=undefined}
        }
        if (signal.aborted) return close()
        this.clients.set(c,close);signal.addEventListener('abort',close,{once:true})
        if (!this.watcher) try {
          this.watcher=watch(join(this.root,'workspaces'),{recursive:true,persistent:false},(_,file)=>{
            if (!file || !/(?:^|[\\/])(?:node_modules|dist|\.npm-cache|\.git)[\\/]/.test(file)){
              if(file)this.touch(file.split(/[\\/]/)[0]);this.publish()
            }
          })
          this.watcher.on('error',error=>{this.warn(error);this.dispose()})
        } catch (error) {this.warn(error)}
        c.enqueue(this.frame)
      },cancel:()=>detach(),
    })
    return new Response(stream,{headers:{'Content-Type':'text/event-stream','Cache-Control':'no-store'}})
  }
  dispose(){clearTimeout(this.timer);this.timer=undefined;for(const close of this.clients.values())close()}
}
