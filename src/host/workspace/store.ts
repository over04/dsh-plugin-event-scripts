import type { Workspace, Change, Hook, FileAction } from '../../shared/protocol.js'
import { manageFiles } from './file-actions.js'
import type { DebugLogs } from '../diagnostics/logs.js'
import { Bindings, definition } from './bindings.js'
import { WorkspaceDisk, type Definition } from './disk.js'
import { Registrations, type Synchronize } from './registrations.js'
import { Preflight } from './preflight.js'

/** One private registry, outside the trees exposed to the file editor. */
export class Store {
  private disk=new WorkspaceDisk()
  private workspaces:Definition[]=[]
  private preflight:Preflight
  private bindings:Bindings
  private registrations:Registrations
  private lifetime = new AbortController()
  private queue: Promise<void> = Promise.resolve()
  readonly ready: Promise<void>

  constructor(private warn: (error: unknown) => void, private notify: (text:string) => void, logs:DebugLogs) {
    this.preflight=new Preflight(this.disk,this.lifetime.signal,logs)
    this.bindings=new Bindings(this.disk,this.preflight)
    this.registrations=new Registrations(this.preflight,logs,notify)
    this.ready = this.load()
  }

  private loaded=false
  watch(sync:Synchronize,cleanup:()=>void) {
    const stop=this.registrations.watch(sync,cleanup)
    if (this.loaded) void this.locked(()=>this.changed()).catch(this.warn)
    return stop
  }
  private async changed() {
    if (this.registrations.reconcile(this.workspaces)) await this.disk.writeIndex(this.workspaces)
  }
  dispose() {this.lifetime.abort();this.registrations.dispose()}

  private async load() {
    this.workspaces=await this.disk.load(this.warn)
    const failures = await this.preflight.check(this.workspaces)
    this.loaded=true
    const changed=this.registrations.reconcile(this.workspaces)
    if (changed || failures.length) {
      await this.disk.writeIndex(this.workspaces)
      this.report(failures)
    }
  }

  private report(failures: string[]) {
    if (!failures.length) return
    for (const failure of failures) this.warn(`编译失败，已停用 ${failure}`)
    const prefix = failures.length > 1 ? `编译失败，已停用 ${failures.length} 个 Hook` : `编译失败，已停用 Hook`
    this.notify(`${prefix} · ${failures[0]}`)
  }

  active(id:string, expected:Hook) {
    const ws = this.get(id)
    return ws.enabled && ws.hooks.some(h => h.id === expected.id && h.enabled && h.entry === expected.entry && h.event === expected.event && h.commandName === expected.commandName)
  }

  async prepare(id:string, hook:Hook, signal:AbortSignal, sessionId?:string) {
    if (!this.active(id,hook)) return
    if (!await this.preflight.fresh(hook)) {
      await this.locked(async () => {
        if (signal.aborted || !this.active(id,hook) || await this.preflight.fresh(hook)) return
        const next = structuredClone(this.workspaces)
        const ws = this.get(id,next)
        const failures = await this.preflight.check([ws],ws.hooks.find(h => h.id === hook.id),sessionId)
        if (!failures.length) return
        this.workspaces = next; await this.changed()
        this.report(failures)
        await this.disk.writeIndex(next).catch(this.warn)
      })
    }
    if (signal.aborted || !this.active(id,hook)) return
    return this.disk.resolve(id,hook.entry)
  }

  disable(id:string, hook:Hook, reason:string) {
    return this.locked(async () => {
      if (this.lifetime.signal.aborted || !this.active(id,hook)) return
      const next = structuredClone(this.workspaces)
      const ws = this.get(id,next)
      const item = ws.hooks.find(h => h.id === hook.id)!
      item.enabled = false
      item.error = reason.slice(0,1000)
      this.preflight.forget(item.id)
      this.workspaces = next; await this.changed()
      this.notify(`调用失败，已停用 Hook · ${ws.name} / ${item.name}：${item.error}`)
      await this.disk.writeIndex(next).catch(this.warn)
    })
  }

  list(): Workspace[] { return this.workspaces.map(ws => ({ ...ws, root: this.disk.location(ws.id) })) }
  private get(id:string,items=this.workspaces) {return definition(id,items)}

  private locked<T>(task: () => Promise<T>) {
    const result = this.queue.then(task)
    this.queue = result.then(() => {}, () => {})
    return result
  }

  change(action: Change) {
    return this.locked(async () => {
      const next = structuredClone(this.workspaces)
      const {id,entry,failures}=await this.bindings.apply(action,next)
      this.workspaces = next; await this.changed()
      this.report(failures)
      return { id, catalog: this.list(), entry }
    })
  }

  files(action:FileAction) {
    return this.locked(async () => {
      const next = structuredClone(this.workspaces)
      const ws = this.get(action.id, next)
      const previous=ws.hooks.slice()
      const target = 'to' in action ? this.get(action.to, next) : ws
      const root = await this.disk.base(ws.id)
      const path = await manageFiles(action, root, ws === target ? root : await this.disk.base(target.id), ws, target, async () => {
        await this.disk.writeIndex(next)
        for (const h of this.get(ws.id).hooks) this.preflight.forget(h.id)
        this.workspaces = next; await this.changed()
      })
      const remaining=new Set(ws.hooks.map(h=>h.id))
      const removed=previous.filter(h=>!remaining.has(h.id))
      return {catalog:this.list(),path,removed}
    })
  }

  async tree(id:string) {this.get(id); return this.disk.tree(id)}
  async read(id:string,path:string) {this.get(id); return this.disk.read(id,path)}
  save(id: string, path: string, expected: string, text: string) {
    return this.locked(async () => {
      this.get(id)
      return this.disk.save(id,path,expected,text)
    })
  }
}
