import {ScriptPolicy,type ToolRegistry} from './host/skill/policy.js'
import {actionsFor} from './host/skill/actions.js'
import {inbox} from './host/skill/inbox.js'
import { fileURLToPath } from 'node:url'
import { observeProjects } from './host/bridge/projects.js'
import type { Logger } from './host/runtime/execute.js'
import { endpoint, plugin, problem } from './shared/protocol.js'
import { listen } from './host/bridge/agent.js'
import { Store } from './host/workspace/store.js'
import { Notifications } from './host/diagnostics/notifications.js'
import { DebugLogs } from './host/diagnostics/logs.js'
import { Runtime } from './host/runtime/dispatch.js'
import type { AgentEvents, Services, CommandService } from './host/platform/types.js'
import { registerCommands } from './host/bridge/commands.js'
import { route } from './host/api.js'

export const name = plugin
declare const __EVENT_SCRIPTS_SKILL__: { name: string; description: string; content: string; source: 'bundled' }
const skill = {
  ...__EVENT_SCRIPTS_SKILL__,
  path: fileURLToPath(new URL('../skills/event-scripts/SKILL.md', import.meta.url)),
  resourceBase: { kind: 'directory', path: fileURLToPath(new URL('../skills/event-scripts/', import.meta.url)) },
} as const

interface Context extends AgentEvents {
  get<K extends keyof Services>(key:K):Services[K]
  logger: Logger
  effect(install: () => () => unknown, label: string): void
  inject(keys:['tools'],ready:(ctx:Context & {tools:ToolRegistry})=>void):void
  inject(keys: ['skills'], ready: (ctx: { skills: { register(definition: typeof skill): () => void } }) => void): void
  inject(keys:['sessionPersistence'],ready:(ctx:{sessionPersistence:{stat(id:string):Promise<unknown>}})=>void):void
  inject(keys:['commands'],ready:(ctx:Context & {commands:CommandService})=>void):void
  inject(keys:['workspaceRegistry'],ready:(ctx:Context & {workspaceRegistry:NonNullable<Services['workspaceRegistry']>})=>void):void
  inject(keys: ['connection'], ready: (ctx: Context & { connection: { fetch: {
    register(options: {path: string; methods: ['GET','POST']; requestBody: 'buffered'; fetch: ReturnType<typeof route>}): () => unknown
  } } }) => void): void
}

/** 宿主侧入口，DSH 加载插件时调用。 */
export function apply(ctx: Context) {
  const warn = (error: unknown) => ctx.logger.warn(`[${name}] ${problem(error)}`)
  const notifications = new Notifications()
  const logs = new DebugLogs()
  void logs.resume().catch(warn)
  const store = new Store(warn, (text,changed) => changed
    ? notifications.send(null,{level:'warning',text:text.slice(0,500),holdMs:2200})
    : notifications.failure(text), logs)
  void store.ready.catch(warn)
  const runtime = new Runtime(store, ctx.logger, notifications, logs, {
    get sandbox() { return ctx.get('sandbox') },
    get attachments() { return ctx.get('attachments') },
    get workingDirectory() { return ctx.get('workingDirectory') },
    get commands() { return ctx.get('commands') },
    get workspaceRegistry() { return ctx.get('workspaceRegistry') },
    get agents() { return ctx.get('agents') },
    get llm() { return ctx.get('llm') },
  })
  const policy=new ScriptPolicy(skill.resourceBase.path)
  const run=actionsFor(store,runtime)
  ctx.inject(['tools'],scope=>scope.effect(()=>policy.install(scope.tools,run),`${name}: script mode`))
  void store.ready.then(()=>inbox(store.disk.root,store.signal,run,warn)).catch(warn)
  ctx.effect(() => {
    const release = listen(ctx, runtime, warn,policy)
    return () => { release(); runtime.dispose() }
  }, `${name}: prompt lifecycle`)
  ctx.inject(['skills'], scope => { scope.skills.register(skill) })
  ctx.inject(['sessionPersistence'],scope=>{
    void store.ready.then(()=>runtime.reconcileSessions(id=>scope.sessionPersistence.stat(id))).catch(warn)
  })
  ctx.inject(['commands'],scope=>{
    scope.effect(()=>registerCommands(scope.commands,store,runtime,warn),`${name}: commands`)
  })
  ctx.inject(['workspaceRegistry'],scope=>{
    scope.effect(()=>observeProjects(scope,runtime,scope.workspaceRegistry),`${name}: projects`)
  })
  // DSH Connection owns authentication, owner access and origin checks.
  ctx.inject(['connection'], scope => scope.effect(() => scope.connection.fetch.register({
    path: endpoint, methods: ['GET','POST'], requestBody: 'buffered', fetch: route(store, runtime),
  }), `${name}: workspace`))
}
