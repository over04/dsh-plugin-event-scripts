import { createHash, randomUUID } from 'node:crypto'
import { lstat, readFile, rename, unlink, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { dshPath } from '@deepseek-ai/dsh-home-paths'
import { registry, plugin, type Workspace } from '../../shared/protocol.js'
import { directory, listFiles, maxBytes, readText, resolveFile } from './files.js'
import { contracts, initialize } from './template.js'
const json = (value: unknown) => JSON.stringify(value, null, 2) + '\n'
const revision = (text: string) => createHash('sha256').update(text).digest('hex')
export async function replace(path: string, data: string) {
  const tmp = `${path}.${randomUUID()}.tmp`
  await writeFile(tmp, data, { flag: 'wx', mode: 0o600 })
  try { await rename(tmp, path) }
  catch (error) { await unlink(tmp).catch(() => {}); throw error }
}

export type Definition = Omit<Workspace,'root'>

export class WorkspaceDisk {
  private root = dshPath('data', plugin)
  private registry = join(this.root, 'projects.json')
  location(id:string) {return join(this.root, 'workspaces',id)}
  writeIndex(items:Definition[]) {return replace(this.registry,json(items))}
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
  async load() {
    let items:Definition[]=[]
    await directory(this.root, true)
    await directory(join(this.root, 'workspaces'), true)
    try {
      if (!(await lstat(this.registry)).isFile()) throw Error('工作区索引无效')
      items = registry.parse(JSON.parse(await readFile(this.registry, 'utf8')))
    } catch (error) {
      if (!(error instanceof Error && 'code' in error && error.code === 'ENOENT')) throw error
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
