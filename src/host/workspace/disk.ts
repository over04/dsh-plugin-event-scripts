import { createHash } from 'node:crypto'
import { lstat, readFile,unlink,writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { dshPath } from '@deepseek-ai/dsh-home-paths'
import { registry, workspace,plugin, type Workspace } from '../../shared/protocol.js'
import { directory, listFiles, maxBytes, readText, replace, resolveFile } from './files.js'
import { ensureSdk } from './sdk.js'
import { contracts, initialize } from './template.js'
const json = (value: unknown) => JSON.stringify(value, null, 2) + '\n'
export const revision = (text: string) => createHash('sha256').update(text).digest('hex')

export type Definition = Omit<Workspace,'root'|'revision'|'reason'|'pending'|'active'|'verified'|'edited'|'triggered'>

export class WorkspaceDisk {
  readonly root = dshPath('data', plugin)
  readonly registry = join(this.root, 'projects.json')
  location(id:string) {return join(this.root, 'workspaces',id)}
  private previous:string|null=null
  private async original(){
    try {
      if(!(await lstat(this.registry)).isFile())throw Error('工作区索引无效')
      return await readFile(this.registry,'utf8')
    }catch(e){if(e instanceof Error&&'code' in e&&e.code==='ENOENT')return null;throw e}
  }
  async writeIndex(items:Definition[]){
    const lock=this.registry+'.lock'
    await writeFile(lock,String(process.pid),{flag:'wx',mode:0o600}).catch(e=>{if(e.code==='EEXIST')throw Error('工作区有其他写入任务，请稍后重试');throw e})
    try{
      if(await this.original()!==this.previous)throw Error('STALE_INDEX：索引被其他进程修改，本次写入已取消')
      const next=json(registry.parse(items));await replace(this.registry,next);this.previous=next
    }finally{await unlink(lock)}
  }
  async proof(id:string){return join(await directory(join(this.root,'verified'),true),id+'.txt')}
  async commit(items:Definition[],previous:Definition,updated:Definition) {
    const before=contracts(previous.hooks), after=contracts(updated.hooks)
    if (before===after) return this.writeIndex(items)
    const sdk=await directory(join(await this.base(updated.id),'sdk'))
    const path=join(sdk,'bindings.d.ts')
    updated.enabled=false
    await replace(path,after)
    try { await this.writeIndex(items) }
    catch(error) { await replace(path,before);throw error }
  }
  async artifact(id:string) {
    return join(await directory(join(this.root,'builds'),true),id+'.json')
  }
  async load(warn:(message:string)=>void) {
    let items:Definition[]=[]
    await directory(this.root, true)
    await directory(join(this.root, 'workspaces'), true)
    await ensureSdk(this.root)
    const lock=this.registry+'.lock'
    const owner=Number(await readFile(lock,'utf8').catch(()=>''))
    if(Number.isSafeInteger(owner)&&owner>0)try{process.kill(owner,0)}catch(e){if(e instanceof Error&&'code'in e&&e.code==='ESRCH')await unlink(lock).catch(()=>{})}
    this.previous=await this.original()
    if(this.previous!==null){
      const rows:unknown=JSON.parse(this.previous)
      if(!Array.isArray(rows))throw Error('工作区索引应为数组')
      const seen=new Set<string>()
      for(const row of rows){
        const valid=workspace.safeParse(row)
        if(!valid.success||seen.has(valid.data.id))continue
        seen.add(valid.data.id);items.push(valid.data)
      }
      if(items.length!==rows.length){
        const backup='rejected-'+Date.now()+'.json'
        await replace(join(this.root,backup),this.previous);await this.writeIndex(items)
        warn(`已隔离 ${rows.length-items.length} 条无效工作区配置，完整备份：${backup}`)
      }
    }
    return items
  }

  async base(id: string, create = false) {
    const parent = await directory(join(await directory(this.root), 'workspaces'))
    return directory(join(parent, id), create)
  }

  async init(id: string) {
    await initialize(await this.base(id, true),id)
  }

  async tree(id: string) {
    return listFiles(await this.base(id))
  }

  async resolve(id: string, path: string, creating = false) {
    return resolveFile(await this.base(id), path, creating)
  }

  async read(id: string, path: string) {
    const absolutePath = await this.resolve(id, path)
    const text = await readText(absolutePath)
    return { path, absolutePath, text, revision: revision(text) }
  }

  async save(id:string, path:string, expected:string, text:string) {
    const current = await this.read(id, path)
    if (current.revision !== expected) throw Error('文件已被其他编辑器修改，本次保存已取消。重新打开前需先备份当前改动。')
    if (Buffer.byteLength(text) > maxBytes) throw Error('文件不能超过 1 MB')
    await replace(current.absolutePath, text)
    return { ...current, text, revision: revision(text) }
  }
}
