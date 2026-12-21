import { endpoint, plugin, problem } from './shared/protocol.js'
import { listen, type AgentEvents } from './host/agent.js'
import { Store } from './host/store.js'
import { Notifications } from './host/notifications.js'
import { Runtime, type Logger } from './host/runtime.js'
import { route } from './host/api.js'

export const name = plugin
interface Context extends AgentEvents {
  logger: Logger
  effect(install: () => () => unknown, label: string): void
  inject(keys: ['connection'], ready: (ctx: Context & { connection: { fetch: {
    register(options: {path: string; methods: ['GET','POST']; requestBody: 'buffered'; fetch: ReturnType<typeof route>}): () => unknown
  } } }) => void): void
}

/** 宿主侧入口，DSH 加载插件时调用。 */
export function apply(ctx: Context) {
  const warn = (error: unknown) => ctx.logger.warn(`[${name}] ${problem(error)}`)
  const notifications = new Notifications()
  const store = new Store(warn, text => notifications.failure(text))
  void store.ready.catch(warn)
  const runtime = new Runtime(store, ctx.logger, notifications)
  ctx.effect(() => {
    const release = listen(ctx, runtime, warn)
    return () => { release(); runtime.dispose() }
  }, `${name}: prompt lifecycle`)
  // DSH Connection owns authentication, owner access and origin checks.
  ctx.inject(['connection'], scope => scope.effect(() => scope.connection.fetch.register({
    path: endpoint, methods: ['GET','POST'], requestBody: 'buffered', fetch: route(store, runtime),
  }), `${name}: workspace`))
}
