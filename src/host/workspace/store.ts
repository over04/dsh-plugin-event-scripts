import { unlink } from 'node:fs/promises'
import { problem, type Workspace, type Change, type Hook, type FileAction } from '../../shared/protocol.js'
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

  constructor(private warn: (error: unknown) => void, private notify: (text:string, changed?:boolean) => void, logs:DebugLogs) {
    this.preflight=new Preflight(this.disk,logs,(id,reason)=>{
      void this.locked(async()=>{
        if (!this.preflight.live(id)) await this.stopProject(id,reason)
      }).catch(this.warn)
    })
    this.bindings=new Bindings(this.disk)
    this.registrations=new Registrations(logs,notify)
    this.ready = this.locked(()=>this.load())
  }

  onDisabled?: (target:Workspace)=>void
  private reportClosed(ws:Definition,reason:string) {
    this.notify(`${reason}，已关闭工作区「${ws.name}」。检查完成后可手动开启。`,true)
    this.onDisabled?.({...ws,root:this.disk.location(ws.id)})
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
  dispose() {this.lifetime.abort();this.preflight.dispose();this.registrations.dispose()}

  private async load() {
    this.workspaces=await this.disk.load()
    let dirty=false
    await Promise.all(this.workspaces.filter(ws=>ws.enabled).map(async ws=>{
      try {await this.preflight.start(ws,true,this.lifetime.signal)}
      catch(error) {
        this.lifetime.signal.throwIfAborted()
        dirty=true;ws.enabled=false
        this.notify(`未开启工作区 ${ws.name}：${problem(error)}`)
      }
    }))
    this.loaded=true
    if (this.registrations.reconcile(this.workspaces)||dirty) await this.disk.writeIndex(this.workspaces)
  }

  private async stopProject(id:string,reason:string) {
    if (this.lifetime.signal.aborted) return
    const ws=this.get(id)
    if (!ws.enabled) return
    this.preflight.close(id)
    ws.enabled=false
    this.registrations.reconcile(this.workspaces)
    try {await this.disk.writeIndex(this.workspaces)}
    finally {this.reportClosed(ws,reason)}
  }

  active(id:string, expected:Hook) {
    const ws=this.get(id)
    return ws.enabled && this.preflight.live(id) && ws.hooks.some(h=>h.id===expected.id && h.enabled &&
      h.entry===expected.entry && h.event===expected.event && h.commandName===expected.commandName)
  }

  has(event:Hook['event']) {
    return this.workspaces.some(ws=>ws.enabled && this.preflight.live(ws.id) && ws.hooks.some(h=>h.enabled&&h.event===event))
  }

  // Capture a generation per event, never per session. Old queued events must not run new code.
  targets(event:Hook['event']) {
    const targets:{ws:Workspace;generation:AbortSignal}[]=[]
    for (const item of this.workspaces) {
      if (!item.enabled || !item.hooks.some(h=>h.enabled&&h.event===event)) continue
      const generation=this.preflight.generation(item.id)
      if (generation) targets.push({ws:{...item,root:this.disk.location(item.id)},generation})
    }
    return targets
  }

  prepare(id:string,hook:Hook) {
    if (this.active(id,hook)) return this.preflight.get(id,hook)
  }

  disable(id:string, hook:Hook, reason:string, generation:AbortSignal) {
    return this.locked(async () => {
      if (generation.aborted || this.lifetime.signal.aborted || !this.active(id,hook)) return
      const next = structuredClone(this.workspaces)
      const ws = this.get(id,next)
      const item = ws.hooks.find(h => h.id === hook.id)!
      item.enabled = false
      item.error = reason.slice(0,1000)
      this.workspaces = next; await this.changed()
      this.notify(`调用失败，已停用 Hook · ${ws.name} / ${item.name}：${item.error}`)
      await this.disk.writeIndex(next).catch(this.warn)
    })
  }

  list(): Workspace[] { return this.workspaces.map(ws => ({ ...ws, enabled:ws.enabled&&this.preflight.live(ws.id), root: this.disk.location(ws.id) })) }
  private get(id:string,items=this.workspaces) {return definition(id,items)}

  private locked<T>(task: () => Promise<T>) {
    const result = this.queue.then(task)
    this.queue = result.then(() => {}, () => {})
    return result
  }

  change(action: Change) {
    return this.locked(async () => {
      const next = structuredClone(this.workspaces)
      const enabledBefore=action.op!=='create' && this.get(action.id).enabled
      const {id,entry,createdFile}=await this.bindings.apply(action,next)
      const ws=this.get(id,next)
      const wasActive=this.preflight.live(id)
      let failure:string|undefined
      if (action.op==='workspace' && action.enabled && !wasActive) {
        try {await this.preflight.start(ws,false,this.lifetime.signal)}
        catch(error) {
          this.lifetime.signal.throwIfAborted()
          ws.enabled=false;failure=problem(error);this.warn(`工作区开启失败：${failure}`)
        }
      } else if (ws.enabled && ws.hooks.some(h=>h.enabled&&!this.preflight.get(id,h))) {
        ws.enabled=false
      }
      try {
        if (action.op==='create') await this.disk.writeIndex(next)
        else await this.disk.commit(next,this.get(id),ws)
      }
      catch(error) {
        if (!wasActive) this.preflight.close(id)
        if (createdFile) await unlink(createdFile).catch(this.warn)
        throw error
      }
      if (!ws.enabled) this.preflight.close(id)
      this.workspaces=next;await this.changed()
      if (failure) this.notify(`未开启工作区 ${ws.name}：${failure}`)
      else if (enabledBefore&&!ws.enabled&&action.op!=='workspace') this.reportClosed(ws,'项目已变更')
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
        const previous=this.get(ws.id)
        await this.disk.commit(next,previous,ws)
        if (!ws.enabled) this.preflight.close(ws.id)
        this.workspaces = next; await this.changed()
        if (previous.enabled&&!ws.enabled) this.reportClosed(ws,'项目文件已变更')
      })
      if (target===ws||action.kind!=='copy') await this.stopProject(ws.id,'项目文件已变更')
      if (target!==ws) await this.stopProject(target.id,'项目文件已变更')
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
      const saved=await this.disk.save(id,path,expected,text)
      await this.stopProject(id,'项目文件已变更')
      return saved
    })
  }
}
