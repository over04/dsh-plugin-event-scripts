import type { Management } from '../../shared/studio.js'
import { replace } from './files.js'
import { Archive,sdkRevision } from './archive.js'
import { fingerprint,syncBindings } from './audit.js'
import { readFile,rm,unlink,writeFile } from 'node:fs/promises'
import { problem, type Workspace, type Change, type Hook, type FileAction } from '../../shared/protocol.js'
import { manageFiles } from './file-actions.js'
import type { DebugLogs } from '../diagnostics/logs.js'
import { Bindings, definition } from './bindings.js'
import { Changes } from './changes.js'
import { workspace } from '../../shared/protocol.js'
import { WorkspaceDisk, revision, type Definition } from './disk.js'
import { Registrations, type Synchronize } from './registrations.js'
import { Preflight } from './preflight.js'

/** One private registry, outside the trees exposed to the file editor. */
export class Store {
  readonly disk=new WorkspaceDisk()
  private reasons=new Map<string,string>()
  readonly requests=new Map<string,string>()
  private readonly stale=new Set<string>()
  private readonly edited=new Map<string,number>()
  readonly triggered=new Map<string,number>()
  readonly updates=new Changes(this.disk.root,error=>this.warn(error),id=>{if(this.workspaces.some(w=>w.id===id))this.edited.set(id,Date.now());if(this.verified.has(id))this.stale.add(id)})
  private workspaces:Definition[]=[]
  private preflight:Preflight
  private bindings:Bindings
  private registrations:Registrations
  get signal(){return this.lifetime.signal}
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

  readonly archive=new Archive(this.disk,e=>this.warn(e))
  onPurge?:(id:string)=>Promise<void>
  private async purge(id:string){
    if(this.workspaces.some(w=>w.id===id))throw Error('工作区仍在使用')
    if(!(await this.archive.list()).some(x=>x.workspace.id===id))throw Error('回收站项目不存在')
    await this.onPurge?.(id);await this.archive.purge(id)
    await unlink(await this.disk.proof(id)).catch(e=>{if(e.code!=='ENOENT')this.warn(e)})
  }
  private async expire(){
    const days=await this.archive.days()
    if(days)for(const rec of await this.archive.list())if(rec.time<Date.now()-days*86400000)await this.purge(rec.workspace.id)
  }
  version(id:string){return this.preflight.version(id)}
  async status(id:string){
    const ws=this.get(id),source=await fingerprint(this.disk,ws)
    return {source,sdk:sdkRevision,verified:this.verified.get(id),active:this.preflight.version(id),workspace:this.list().find(w=>w.id===id)}
  }
  readonly verified=new Map<string,string>()
  async markVerified(id:string,proof:string){
    await this.locked(async()=>{
      if(proof!==await fingerprint(this.disk,this.get(id)))throw Error('验收结果已过期')
      await replace(await this.disk.proof(id),proof);this.verified.set(id,proof);this.stale.delete(id);this.reasons.delete(id);this.updates.publish()
    })
  }
  inspect(id:string){return structuredClone(this.get(id))}
  manage(c:Management){return this.locked(async()=>{
    const next=structuredClone(this.workspaces)
    const a=this.archive
    const commit=async()=>{
      await this.disk.writeIndex(next);this.workspaces=next;await this.changed()
    }
    if(c.action==='bin'||c.action==='retention'){
      if(c.action==='retention')await a.days(c.days)
      await this.expire();return {days:await a.days(),items:await a.list()}
    }
    if(c.action==='purge'){await this.purge(c.id);return true}
    if(c.action==='import'||c.action==='duplicate'||c.action==='recover'){
      if(next.some(w=>w.name===c.name))throw Error('工作区名称已存在')
      if(c.action==='recover')await a.recover(c.id,c.name,next,async w=>{next.push(w);await commit()})
      else {
        const data=c.action==='import'?c.bundle:await a.pack(this.get(c.id))
        if(data.sdk!==sdkRevision)throw Error('SDK 版本不一致，请用当前版本重新导出')
        const copy=await a.unpack(data,c.name,next);next.push(copy)
        try{await commit()}catch(e){if(this.workspaces!==next)await rm(await this.disk.base(copy.id),{recursive:true,force:true});throw e}
        if(c.action==='duplicate'&&c.experiment)await a.snapshot(copy,'实验起点')
      }
      return {id:next.at(-1)!.id,catalog:this.list()}
    }
    const ws=this.get(c.id,next)
    if(c.action==='status')return this.status(c.id)
    if(c.action==='history')return a.versions(c.id)
    if(c.action==='snapshot')return a.version(c.id,c.version)
    if(c.action==='export')return a.pack(ws)
    if(!('expected' in c))throw Error('无效操作')
    this.assertVersion(ws,c.expected)
    if(c.action==='dismiss'){this.requests.delete(ws.id);this.updates.publish();return true}
    if(c.action==='label'){ws.labels=c.labels;await commit();return true}
    if(c.action==='move'&&!c.hookId){next.splice(next.indexOf(ws),1);next.splice(c.to,0,ws);await commit();return true}
    if(c.action==='trash'){
      this.preflight.close(ws.id);next.splice(next.indexOf(ws),1)
      try{await a.trash(ws,commit)}catch(e){await this.stopProject(ws.id,'移入回收站失败');throw e}
      this.triggered.delete(ws.id);this.edited.delete(ws.id);this.stale.delete(ws.id);this.verified.delete(ws.id);this.reasons.delete(ws.id);this.requests.delete(ws.id);return true
    }
    if(c.action==='repair'&&(!c.fingerprint||c.fingerprint!==await fingerprint(this.disk,ws)))throw Error('请先重新诊断')
    const backup=await a.snapshot(ws,'更改前：'+c.action)
    this.preflight.close(ws.id);ws.enabled=false
    try {
      if(c.action==='move'){
        const i=ws.hooks.findIndex(h=>h.id===c.hookId);if(i<0)throw Error('找不到 Hook')
        ws.hooks.splice(c.to,0,...ws.hooks.splice(i,1))
      }else if(c.action==='repair'){
        const keep:Hook[]=[]
        for(const h of ws.hooks){
          try{await this.disk.read(ws.id,h.entry);keep.push(h)}catch(e){if(!(e instanceof Error&&'code'in e&&e.code==='ENOENT'))throw e}
        }
        ws.hooks=keep;this.requests.delete(ws.id)
      }else if(c.action==='rollback'){
        const data=await a.version(ws.id,c.version)
        if(data.workspace.id!==ws.id)throw Error('快照不属于当前工作区')
        Object.assign(ws,await a.unpack(data,ws.name,next,ws.id))
      }
      await syncBindings(this.disk,ws);await commit()
      await unlink(await this.disk.artifact(ws.id)).catch(e=>{if(e.code!=='ENOENT')this.warn(e)})
      this.verified.delete(ws.id);this.reasons.set(ws.id,'项目已变更');return true
    }catch(e){
      if(this.workspaces!==next){
        if(c.action==='rollback')await a.unpack(backup,ws.name,next,ws.id).catch(this.warn)
        await syncBindings(this.disk,this.get(ws.id)).catch(this.warn);await this.stopProject(ws.id,'变更失败')
      }
      throw e
    }
  })}

  onDisabled?: (target:Workspace)=>void
  private reportClosed(ws:Definition,reason:string) {
    this.reasons.set(ws.id,reason);this.updates.publish()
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
    this.updates.publish()
    if (this.registrations.reconcile(this.workspaces)) await this.disk.writeIndex(this.workspaces)
  }
  dispose() {this.updates.dispose();this.lifetime.abort();this.preflight.dispose();this.registrations.dispose()}

  private async load() {
    this.workspaces=await this.disk.load(this.notify)
    for(const ws of this.workspaces){
      const proof=await readFile(await this.disk.proof(ws.id),'utf8').catch(()=>null)
      if(proof&&/^[a-f0-9]{64}$/.test(proof))this.verified.set(ws.id,proof)
    }
    let dirty=false
    await Promise.all(this.workspaces.filter(ws=>ws.enabled).map(async ws=>{
      try {await this.preflight.start(ws,true,this.lifetime.signal)}
      catch(error) {
        this.lifetime.signal.throwIfAborted()
        dirty=true;ws.enabled=false
        this.notify(`未开启工作区 ${ws.name}：${problem(error)}`)
      }
    }))
    for(const ws of this.workspaces)if(this.verified.has(ws.id)||this.preflight.live(ws.id)){
      const current=await fingerprint(this.disk,ws).catch(()=>null)
      if((this.version(ws.id)??this.verified.get(ws.id))!==current)this.stale.add(ws.id)
    }
    await this.expire().catch(this.warn)
    this.loaded=true
    if (this.registrations.reconcile(this.workspaces)||dirty) await this.disk.writeIndex(this.workspaces)
  }

  private async stopProject(id:string,reason:string) {
    if (this.lifetime.signal.aborted) return
    const ws=this.workspaces.find(item=>item.id===id)
    if (!ws?.enabled) return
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

  private revision(ws:Definition){return revision(JSON.stringify(workspace.parse(ws)))}
  private assertVersion(ws:Definition,expected?:string){
    if(expected && this.revision(ws)!==expected) throw Error('STALE_REVISION：工作区已变更，请刷新后重试')
  }
  list(): Workspace[] { return this.workspaces.map(ws => ({ ...ws, enabled:ws.enabled&&this.preflight.live(ws.id), root: this.disk.location(ws.id),
    edited:this.edited.get(ws.id),triggered:this.triggered.get(ws.id),revision:this.revision(ws),active:this.version(ws.id),stale:this.stale.has(ws.id)||undefined,verified:this.verified.get(ws.id),reason:this.reasons.get(ws.id),pending:this.requests.get(ws.id) })) }
  private get(id:string,items=this.workspaces) {return definition(id,items)}

  private locked<T>(task: () => Promise<T>) {
    const result = this.queue.then(task)
    this.queue = result.then(() => {}, () => {})
    return result
  }

  change(action: Change) {
    return this.locked(async () => {
      const next = structuredClone(this.workspaces)
      if(action.op!=='create')this.assertVersion(this.get(action.id),action.expected)
      const enabledBefore=action.op!=='create' && this.get(action.id).enabled
      if(action.op!=='create'&&action.op!=='rename'&&action.op!=='workspace')await this.archive.snapshot(this.get(action.id),'绑定变更前').catch(this.warn)
      const {id,entry,createdFile}=await this.bindings.apply(action,next)
      const ws=this.get(id,next)
      const wasActive=this.preflight.live(id)
      let failure:string|undefined
      if (action.op==='workspace' && action.enabled && !wasActive) {
        try {await this.preflight.start(ws,false,this.lifetime.signal);await this.archive.snapshot(ws,'已确认构建').catch(this.warn)}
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
      if(action.op==='workspace'){this.reasons.delete(id);if(ws.enabled)this.stale.delete(id)}
      else if(action.op!=='rename'&&this.verified.has(id))this.stale.add(id)
      if(failure)this.reasons.set(id,failure)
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
      if(action.kind==='delete'||action.kind==='move')await this.archive.snapshot(ws,'文件操作前').catch(this.warn)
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
      this.updates.publish()
      return {catalog:this.list(),path,removed}
    })
  }

  createSource(id:string,path:string,text:string){
    return this.locked(async()=>{
      this.get(id)
      if(Buffer.byteLength(text)>1048576)throw Error('文件超过 1 MiB')
      await writeFile(await this.disk.resolve(id,path,true),text,{flag:'wx',mode:0o600})
      this.edited.set(id,Date.now());await this.stopProject(id,'项目新增文件');this.updates.publish();return this.disk.read(id,path)
    })
  }
  async tree(id:string) {this.get(id); return this.disk.tree(id)}
  async read(id:string,path:string) {this.get(id); return this.disk.read(id,path)}
  save(id: string, path: string, expected: string, text: string) {
    return this.locked(async () => {
      this.get(id)
      if((await this.disk.read(id,path)).revision!==expected)throw Error('文件已被其他编辑器修改，请刷新后合并。')
      await this.archive.snapshot(this.get(id),'保存前').catch(this.warn)
      const saved=await this.disk.save(id,path,expected,text)
      this.edited.set(id,Date.now())
      if(this.verified.has(id))this.stale.add(id)
      await this.stopProject(id,'项目文件已变更')
      this.updates.publish()
      return saved
    })
  }
}
