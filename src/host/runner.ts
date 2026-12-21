import { parentPort, workerData } from 'node:worker_threads'
import { pathToFileURL } from 'node:url'

// The Host validates the entry inside its own project before starting this worker.
// A fresh module graph also picks up edits to utilities imported by the hook.
const data: unknown = workerData
if (!data || typeof data !== 'object' || !('path' in data) || typeof data.path !== 'string' ||
  !('event' in data) || !data.event || typeof data.event !== 'object' || !('type' in data.event)) throw Error('无效的脚本参数')
const { path, event } = data
const { default: handler }: {default: unknown} = await import(pathToFileURL(path).href)
if (typeof handler !== 'function') throw Error('入口必须 default 导出一个异步函数')
const result: unknown = await handler(event)
parentPort?.postMessage(event.type === 'prompt.afterSend' ? undefined : result)
