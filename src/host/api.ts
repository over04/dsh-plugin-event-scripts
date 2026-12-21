import { command, problem } from '../shared/protocol.js'
import type { Store } from './store.js'
import type { Runtime } from './runtime.js'

export function route(store: Store, runtime: Runtime) {
  const respond = (data: unknown, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } })
  return async (request: Request) => {
    if (request.method === 'GET' && request.headers.get('accept')?.includes('text/event-stream')) {
      if (new URL(request.url).searchParams.get('stream') === 'debug') return runtime.logs.open(request.signal)
      return runtime.notifications.open(request.signal)
    }
    if (request.method !== 'POST' || !/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type') ?? '')) {
      return respond({ error: '仅支持 JSON POST' }, 415)
    }
    try {
      const body = await request.text()
      if (Buffer.byteLength(body) > 4 * 1024 * 1024) return respond({ error: '请求过大' }, 413)
      const parsed = command.safeParse(JSON.parse(body))
      if (!parsed.success) return respond({ error: parsed.error.issues[0]?.message ?? '参数有误' }, 400)
      const c = parsed.data
      await store.ready
      request.signal.throwIfAborted()
      switch (c.op) {
        case 'list': return respond(store.list())
        case 'clearLogs': runtime.logs.clear(); return respond(true)
        case 'files': return respond(await store.files(c.action))
        case 'tree': return respond(await store.tree(c.id))
        case 'read': return respond(await store.read(c.id, c.path))
        case 'save': return respond(await store.save(c.id, c.path, c.revision, c.text))
        case 'enter': return respond(await runtime.run(c.event, request.signal))
        default: return respond(await store.change(c))
      }
    } catch (error) { return respond({ error: problem(error) }, 400) }
  }
}
