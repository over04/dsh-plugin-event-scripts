import type { Notice } from '../shared/protocol.js'

const encoder = new TextEncoder()

/** Live owner-only stream; never persist or replay the contents of a script notification. */
export class Notifications {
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
      },
      cancel: () => detach(),
    }, {highWaterMark:8})
    return new Response(stream, {headers:{ 'Content-Type':'text/event-stream', 'Cache-Control':'no-store' }})
  }

  send(sessionId:string, {level,text,holdMs}:Notice) {
    const frame = encoder.encode(`data: ${JSON.stringify({sessionId,level,text,holdMs})}\n\n`)
    for (const client of this.clients.keys()) if ((client.desiredSize ?? 0) > 0) client.enqueue(frame)
  }

  dispose() { for (const close of this.clients.values()) close() }
}
