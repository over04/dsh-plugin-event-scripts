import { parentPort, workerData } from 'node:worker_threads'
import { pathToFileURL } from 'node:url'
import type { ScriptContext, Notify } from '../shared/hooks.js'
import { directory, listFiles, readText, resolveFile } from './files.js'

function named(value: unknown): value is {id: string; name: string} {
  return !!value && typeof value === 'object' && 'id' in value && typeof value.id === 'string' &&
    'name' in value && typeof value.name === 'string'
}

// The Host validates the entry inside its own project before starting this worker.
// A fresh module graph also picks up edits to utilities imported by the hook.
async function run(data: unknown) {
  if (!data || typeof data !== 'object' || !('path' in data) || typeof data.path !== 'string' ||
    !('workspace' in data) || !named(data.workspace) || !('root' in data.workspace) || typeof data.workspace.root !== 'string' ||
    !('hook' in data) || !named(data.hook) || !('entry' in data.hook) || typeof data.hook.entry !== 'string' ||
    !('event' in data) || !data.event || typeof data.event !== 'object' || !('type' in data.event)) throw Error('无效的脚本参数')
  const { path, event } = data
  const { id, name, root } = data.workspace
  const notify = (level: keyof ScriptContext['ui']['notify']): Notify => (message, holdMs) => {
    const text = String(message).trim().slice(0,500)
    if (text) parentPort?.postMessage({ kind:'notify', level, text,
      holdMs:holdMs !== undefined && Number.isFinite(holdMs) ? Math.max(500, Math.min(10000,holdMs)) : undefined })
  }
  const log = (level: keyof ScriptContext['log']) => (message: string) => {
    parentPort?.postMessage({ kind:'log', level, text:String(message).slice(0,4096) })
  }
  const ctx: ScriptContext = {
    ui:{ notify:{ info:notify('info'), success:notify('success'), warning:notify('warning'), error:notify('error') } },
    log:{ info:log('info'), warn:log('warn'), error:log('error') },
    hook:{ id:data.hook.id, name:data.hook.name, entry:data.hook.entry },
    workspace:{ id, name, root, files:{
      list:async () => listFiles(await directory(root)),
      readText:async relative => readText(await resolveFile(await directory(root),relative)),
    } },
  }
  const { default: handler }: {default: unknown} = await import(pathToFileURL(path).href)
  if (typeof handler !== 'function') throw Error('入口必须 default 导出一个异步函数')
  // Only an exception thrown from inside the handler is a recoverable script failure.
  let result: unknown
  try { result = await handler(event, ctx) }
  catch (error) {
    parentPort?.postMessage({kind:'exception', text:(error instanceof Error ? error.message : String(error)).slice(0,4096)})
    return
  }
  parentPort?.postMessage({ kind:'result', value:event.type === 'prompt.afterSend' ? undefined : result })
}

const data: unknown = workerData
if (data && typeof data === 'object' && 'compile' in data) {
  const { compile } = await import('./compiler.js')
  parentPort?.postMessage(await compile(data.compile))
} else await run(data)
