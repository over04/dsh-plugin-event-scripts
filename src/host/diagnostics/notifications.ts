import type { Notice } from '../../shared/protocol.js'

const encoder = new TextEncoder()

/** Only Host diagnostics wait for the first UI. Script notifications remain strictly live. */
export class Notifications {
  private pending: Notice[] = []
  private clients = new Map<ReadableStreamDefaultController<Uint8Array>, () => void>()

  open(signal:AbortSignal) {
    let detach: () => void
    const stream = new ReadableStream<Uint8Array>({
      start: controller => {
        const close = () => { detach(); controller.close() }
        detach = () => {
          this.clients.delete(controller)
          signal.removeEventListener('abort', close)
        }
        if (signal.aborted) return close()
        this.clients.set(controller, close)
        signal.addEventListener('abort', close, {once:true})
        controller.enqueue(encoder.encode(': connected\n\n'))
        for (const notice of this.pending.splice(0)) this.send(null, notice)
      },
      cancel: () => detach(),
    }, {highWaterMark:8})
    return new Response(stream, {headers:{ 'Content-Type':'text/event-stream', 'Cache-Control':'no-store' }})
  }

  failure(text: string) {
    const notice: Notice = {level:'error', text:text.slice(0,500), holdMs:8000}
    if (this.clients.size) this.send(null, notice)
    else {
      if (this.pending.length === 5) this.pending.shift()
      this.pending.push(notice)
    }
  }

  send(sessionId:string | null, {level,text,holdMs}:Notice, script=false) {
    const frame = encoder.encode(`data: ${JSON.stringify({sessionId,level,text,holdMs,...(script?{script:true}:{})})}\n\n`)
    for (const client of this.clients.keys()) if ((client.desiredSize ?? 0) > 0) client.enqueue(frame)
  }

  dispose() { this.pending.length = 0; for (const close of this.clients.values()) close() }
}
