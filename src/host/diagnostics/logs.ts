import { logLimit, type Hook, type LogRecord, type Workspace } from '../../shared/protocol.js'

const encoder = new TextEncoder()
type Origin = Pick<Workspace, 'id' | 'name'>

/** Owner-only, bounded history. Never store the prompt, the result or the script context. */
export class DebugLogs {
  private records:LogRecord[] = []
  private sequence = 0
  private generation = 0
  private clients = new Map<() => void, () => void>()
  private timer?:ReturnType<typeof setTimeout>

  append(ws:Origin, hook:Hook, source:LogRecord['source'], level:LogRecord['level'], text:string, sessionId?:string) {
    this.records.push({seq:++this.sequence, time:Date.now(), workspaceId:ws.id, workspace:ws.name, hookId:hook.id,
      hook:hook.name, entry:hook.entry, event:hook.event, source, level, sessionId, text:text.slice(0,4096)})
    if (this.records.length > logLimit) this.records.shift()
    if (this.clients.size && !this.timer) this.timer = setTimeout(() => {
      this.timer = undefined
      this.broadcast()
    }, 40)
  }

  private broadcast() { for (const send of this.clients.keys()) send() }
  clear() {
    this.records = []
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
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({reset,records})}\n\n`))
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
    clearTimeout(this.timer)
    for (const close of this.clients.values()) close()
    this.records = []
  }
}
