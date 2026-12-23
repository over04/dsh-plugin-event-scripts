import { command, problem, type Workspace, type Hook } from '../shared/protocol.js'
import type { Store } from './workspace/store.js'
import type { Runtime } from './runtime/dispatch.js'

export function route(store: Store, runtime: Runtime) {
  function unbound(target:Workspace,h:Hook) {
    runtime.observe({type:'hook.unbound',workspaceId:target.id,timestamp:Date.now(),
      hookId:h.id,eventType:h.event,entry:h.entry},{target})
  }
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
      const before='id' in c ? store.list().find(w=>w.id===c.id) : undefined
      switch (c.op) {
        case 'list': return respond(store.list())
        case 'clearLogs': runtime.logs.clear(); return respond(true)
        case 'files': {
          const {removed,...result}=await store.files(c.action)
          const id=c.action.id
          const target=result.catalog.find(w=>w.id===id)
          if (target) for (const hook of removed) unbound(target,hook)
          return respond(result)
        }
        case 'tree': return respond(await store.tree(c.id))
        case 'read': return respond(await store.read(c.id, c.path))
        case 'compose': return respond(await runtime.compose(c.event,request.signal))
        case 'commit': runtime.deliveries.accept(c.ticket,runtime.agent(c.sessionId)); return respond(true)
        case 'save': {
          const saved=await store.save(c.id,c.path,c.revision,c.text)
          const target=store.list().find(ws=>ws.id===c.id)
          if (target) runtime.observe({type:'editor.saved',workspaceId:c.id,path:c.path,revision:saved.revision,previousRevision:c.revision,timestamp:Date.now()},{target})
          return respond(saved)
        }
        default: {
          const result=await store.change(c)
          const target=result.catalog.find(w=>w.id===result.id)
          if (target) {
            const base={workspaceId:target.id,timestamp:Date.now(),name:target.name}
            if (c.op==='create') runtime.observe({...base,type:'workspace.created'},{target})
            if (c.op==='rename' && before?.name!==target.name) runtime.observe({...base,type:'workspace.renamed',previous:before?.name??''},{target})
            if (c.op==='workspace' && before && before.enabled!==target.enabled) runtime.observe({...base,type:target.enabled?'workspace.enabled':'workspace.disabled'},{target})
            const h='hookId' in c ? before?.hooks.find(h=>h.id===c.hookId) : target.hooks.find(h=>h.entry===result.entry)
            if (h) {
              const fact={workspaceId:target.id,timestamp:Date.now(),hookId:h.id,eventType:h.event,entry:h.entry}
              if (c.op==='bind'||c.op==='add') runtime.observe({...fact,type:'hook.bound'},{target})
              if (c.op==='unlink') unbound(target,h)
              if (c.op==='enable' && h.enabled!==c.enabled && target.hooks.some(x=>x.id===h.id && x.enabled===c.enabled)) runtime.observe({...fact,type:c.enabled?'hook.manuallyEnabled':'hook.manuallyDisabled'},{target})
            }
          }
          return respond(result)
        }
      }
    } catch (error) { return respond({ error: problem(error) }, 400) }
  }
}
