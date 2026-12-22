import { Worker } from 'node:worker_threads'

/** Both preflight and execution are cancellable and run outside the DSH main thread. */
export function workerTask<T>(data: unknown, signal: AbortSignal, seconds: number,
  receive: (value: unknown, reply:(value:unknown)=>void) => { result: T } | undefined): Promise<T> {
  return new Promise((resolve, reject) => {
    signal.throwIfAborted()
    const worker = new Worker(new URL('./runner.js', import.meta.url), { workerData:data, execArgv:[] })
    const timer = setTimeout(() => finish(Error(`脚本处理超过 ${seconds} 秒`)), seconds * 1000)
    const stop = () => finish(signal.reason)
    let settled = false
    function finish(error: unknown, outcome?: { result: T }) {
      if (settled) return
      settled = true
      clearTimeout(timer)
      signal.removeEventListener('abort', stop)
      void worker.terminate()
      if (outcome) resolve(outcome.result)
      else reject(error)
    }
    signal.addEventListener('abort', stop, { once:true })
    worker.on('message', (value: unknown) => {
      if (settled) return
      try {
        const outcome = receive(value, reply=>{ if (!settled) worker.postMessage(reply) })
        if (outcome) finish(undefined, outcome)
      } catch (error) { finish(error) }
    })
    worker.once('error', error => finish(error))
    worker.once('exit', code => finish(Error(`脚本提前退出 (${code})`)))
  })
}
