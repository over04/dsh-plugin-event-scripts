import { workerTask } from './worker.js'
import { z } from 'zod'
import type { ScriptEvent } from '../shared/hooks.js'
import { enter, logLevel, notice, problem, type Hook, type Workspace } from '../shared/protocol.js'
import type { DebugLogs } from './logs.js'
import type { Notifications } from './notifications.js'
import type { Store } from './store.js'

const returned = z.object({ type: z.literal('prompt.beforeSend'), text: z.string().max(1024 * 1024) })
class HandlerException extends Error {}
const message = z.discriminatedUnion('kind', [
  z.object({ kind:z.literal('exception'), text:z.string().max(4096) }),
  z.object({ kind:z.literal('result'), value:z.unknown() }),
  notice.extend({ kind:z.literal('notify') }),
  z.object({ kind:z.literal('log'), level:logLevel, text:z.string().max(4096) }),
])
export type Logger = Record<'info' | 'warn' | 'error', (text: string) => void>

export class Runtime {
  private readonly lifetime = new AbortController()
  constructor(private readonly store: Store, private readonly logger: Logger, readonly notifications: Notifications, readonly logs: DebugLogs) {}

  dispose() { this.lifetime.abort(); this.store.dispose(); this.notifications.dispose(); this.logs.dispose() }
  private execute(path: string, ws: Workspace, hook: Hook, event: ScriptEvent, signal: AbortSignal): Promise<unknown> {
    const workspace = {id:ws.id, name:ws.name, root:ws.root}
    return workerTask({ path, event, workspace, hook }, signal, 15, value => {
      const parsed = message.safeParse(value)
      if (!parsed.success) throw Error('脚本消息格式错误')
      const msg = parsed.data
      if (msg.kind === 'result') return { result:msg.value }
      if (msg.kind === 'exception') throw new HandlerException(msg.text)
      if (msg.kind === 'notify') this.notifications.send(event.sessionId, msg)
      else {
        this.logs.append(ws, hook, 'script', msg.level, msg.text, event.sessionId)
        this.logger[msg.level](`${ws.name} / ${hook.name}: ${msg.text}`)
      }
    })
  }

  async run<E extends ScriptEvent>(original: E, cancel?: AbortSignal): Promise<E | null> {
    await this.store.ready
    const signal = cancel ? AbortSignal.any([cancel, this.lifetime.signal]) : this.lifetime.signal
    let current = original
    for (const ws of this.store.list()) {
      if (!ws.enabled) continue
      for (const hook of ws.hooks) {
        if (!hook.enabled || hook.event !== original.type) continue
        if (signal.aborted) return current
        try {
          const path = await this.store.prepare(ws.id,hook,signal,original.sessionId)
          if (!path || signal.aborted) continue
          const value = await this.execute(path, ws, hook, current, signal)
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
          if (!signal.aborted) {
            const reason = error instanceof z.ZodError ? `返回值不符合 ${hook.event} 约定：${error.issues[0]?.path.join('.') || '应返回事件或 null'}` : problem(error)
            this.logs.append(ws, hook, 'runtime', 'error', reason, original.sessionId)
            this.logger.warn(`${ws.name} / ${hook.name}: ${reason}`)
            if (!(error instanceof HandlerException)) await this.store.disable(ws.id,hook,reason)
          }
          // A script exception is distinct from a deliberate null. Keep the last valid input.
        }
      }
    }
    return current
  }
}
