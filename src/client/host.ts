import type { ZodType } from 'zod'
import type { MenuScope } from './file-menu.js'
import { endpoint, enter, plugin, type Command } from '../shared/protocol.js'

export function endpointUrl() {
  const url = new URL(endpoint.slice(1), document.baseURI)
  if (url.origin !== location.origin) throw Error('无效的 DSH 服务地址')
  return url
}

export async function call<T>(action: Command, schema: ZodType<T>, signal?: AbortSignal): Promise<T> {
  const response = await fetch(endpointUrl(), { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(action), signal, credentials: 'same-origin', redirect: 'error' })
  const body: unknown = await response.json()
  if (!response.ok) throw Error(body && typeof body === 'object' && 'error' in body && typeof body.error === 'string'
    ? body.error : `DSH 服务请求失败 (${response.status})`)
  return schema.parse(body)
}

type Send = (session: {sessionId: string}, text: string, ids: readonly string[], mode: 'queue'|'steer',
  signal?: AbortSignal, accept?: () => void) => Promise<unknown>
interface Composer {
  conversation: { sendSession: Send; input: { for(ctx: unknown): unknown } }
  sessions: { binding(id: string): {ctx: unknown} | undefined }
}
export interface Scope {
  effect(install: () => () => void, label: string): void
}
export interface Entry {
  component: unknown; options: { id?: string }; inject?: () => Record<string, unknown>; locale?: string
}
export interface PanelScope extends Scope {
  inject(keys:['contextMenus'], ready:(ctx: MenuScope) => void): void
  inject(keys:['sessions','workspaces'], ready:(ctx: Scope & {sessions:{list:unknown}; workspaces:{list:unknown}}) => void): void
  slots: {
    inject(slot: string, register: () => () => void): (() => void) | undefined
    register<P>(options: {name: string; key?: string; id?: string; order?: number; label?: string}, component: (props: P) => import('react').ReactNode): () => void
    entries(name: string): readonly Entry[]
    subscribe(name: string, change: () => void): () => void
  }
  locale: { bind(namespace: string): (key:string) => string }
}
export interface Client {
  inject(keys: ['slots','sessions'], ready: (ctx: Pick<PanelScope,'slots'> & Pick<Composer,'sessions'>) => void): void
  inject(keys: ['conversation','sessions'], ready: (ctx: Composer & Scope) => void): void
  inject(keys: ['slots','locale'], ready: (ctx: PanelScope) => void): void
}

function record(x: unknown): Record<string, unknown> | undefined {
  return typeof x === 'object' && x && !Array.isArray(x) ? x as Record<string, unknown> : undefined
}

// 0.3.0-rc.4: the composer has no asynchronous before-submit extension. Its
// default sink is reached after Enter/IME arbitration and chip serialization.
// The submit source lives on the currently locked attempt, not on the DOM.
export function interceptInput(ctx: Composer) {
  const service = ctx.conversation
  const key = 'sendSession'
  const original = service[key]
  const old = Object.getOwnPropertyDescriptor(service, key)
  if (typeof original !== 'function' || (old && !old.configurable)) return () => {}
  let active = true
  const lifetime = new AbortController()
  const intercept = async (...[session, text, ids, mode, signal]: Parameters<Send>) => {
    const sessionId = session.sessionId
    const binding = ctx.sessions.binding(sessionId)
    if (!binding) return
    const shell = record(service.input.for(binding.ctx))
    const attempt = record(record(shell?.core)?.sendingAttempt)
    const submission = record(attempt?.submission)
    if (submission?.source !== 'enter') return
    const event = { type: 'input.enter' as const, sessionId, mode, text, attachmentCount: ids.length,
      timestamp: typeof submission.timestamp === 'number' ? submission.timestamp : Date.now() }
    return call({ op: 'enter', event }, enter.nullable(), signal ? AbortSignal.any([signal,lifetime.signal]) : lifetime.signal)
  }
  const replacement: Send = async function (this: unknown, session, text, ids, mode, signal, accept) {
    if (active) {
      try {
        const result = await intercept(session, text, ids, mode, signal)
        if (result === null) return { kind: 'error' }
        if (active && result !== undefined) ({ text, mode } = result)
      } catch (error) {
        if (active && !signal?.aborted) console.warn(`[${plugin}] 输入拦截不可用`, error)
      }
    }
    if (signal?.aborted) return { kind: 'error' }
    return original.call(this, session, text, ids, mode, signal, accept)
  }
  if (!Reflect.defineProperty(service, key, { value: replacement, writable: true, configurable: true })) return () => {}
  return () => {
    active = false
    lifetime.abort()
    if (Object.getOwnPropertyDescriptor(service, key)?.value !== replacement) return
    if (old) Object.defineProperty(service, key, old)
    else Reflect.deleteProperty(service, key)
  }
}
