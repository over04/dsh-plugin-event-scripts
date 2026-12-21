import { Worker } from 'node:worker_threads'
import { z } from 'zod'
import type { ScriptEvent } from '../shared/hooks.js'
import { enter, problem } from '../shared/protocol.js'
import type { Store } from './store.js'

const returned = z.object({ type: z.literal('prompt.beforeSend'), text: z.string().max(1024 * 1024) })

export class Runtime {
  private readonly lifetime = new AbortController()
  constructor(private readonly store: Store, private readonly warn: (text: string) => void) {}

  dispose() { this.lifetime.abort() }
  private execute(path: string, event: ScriptEvent, signal: AbortSignal): Promise<unknown> {
    return new Promise((resolve, reject) => {
      signal.throwIfAborted()
      const worker = new Worker(new URL('./runner.js', import.meta.url), { workerData: { path, event }, execArgv: [] })
      const timeout = setTimeout(() => finish(Error('执行超过 15 秒')), 15000)
      const stop = () => finish(signal.reason)
      let settled = false
      function finish(error?: unknown, value?: unknown) {
        if (settled) return
        settled = true
        clearTimeout(timeout)
        signal.removeEventListener('abort', stop)
        void worker.terminate()
        if (error !== undefined) reject(error)
        else resolve(value)
      }
      signal.addEventListener('abort', stop, { once: true })
      worker.once('message', (value: unknown) => finish(undefined, value))
      worker.once('error', error => finish(error))
      worker.once('exit', code => finish(Error(`脚本提前退出 (${code})`)))
    })
  }

  async run<E extends ScriptEvent>(original: E, cancel?: AbortSignal): Promise<E | null> {
    await this.store.ready
    const signal = cancel ? AbortSignal.any([cancel, this.lifetime.signal]) : this.lifetime.signal
    let current = original
    for (const ws of this.store.list()) {
      for (const hook of ws.hooks) {
        if (!hook.enabled || hook.event !== original.type) continue
        if (signal.aborted) return current
        try {
          const path = await this.store.resolve(ws.id, hook.entry)
          const value = await this.execute(path, current, signal)
          if (current.type === 'prompt.afterSend') continue
          if (value === null) return null
          // Session identity, attachment handles and message provenance stay with DSH.
          if (current.type === 'input.enter') {
            const { text, mode } = enter.parse(value)
            current = { ...current, text, mode }
          } else {
            current = { ...current, text: returned.parse(value).text }
          }
        } catch (error) {
          if (!signal.aborted) this.warn(`${ws.name} / ${hook.name}: ${problem(error)}`)
          // A script exception is distinct from a deliberate null. Keep the last valid input.
        }
      }
    }
    return current
  }
}
