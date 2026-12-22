import { createHash, randomUUID } from 'node:crypto'
import { lstat, readFile, rename, unlink, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { dshPath } from '@deepseek-ai/dsh-home-paths'
import { registry, plugin, type Workspace } from '../../shared/protocol.js'
import { directory, listFiles, maxBytes, readText, resolveFile } from './files.js'

declare const __HOOK_TYPES__: string
const json = (value: unknown) => JSON.stringify(value, null, 2) + '\n'
const revision = (text: string) => createHash('sha256').update(text).digest('hex')
// Replace only generated declarations. User-edited files are never overwritten.
const originalTypes = '080909b58588ab51d07cc1f0a1370a49135a21f32fe7a518166388ed96e940fa'
async function replace(path: string, data: string) {
  const tmp = `${path}.${randomUUID()}.tmp`
  await writeFile(tmp, data, { flag: 'wx', mode: 0o600 })
  try { await rename(tmp, path) }
  catch (error) { await unlink(tmp).catch(() => {}); throw error }
}

export type Definition = Omit<Workspace,'root'>

export class WorkspaceDisk {
  private root = dshPath('data', plugin)
  private registry = join(this.root, 'workspaces.json')
  location(id:string) {return join(this.root, 'workspaces',id)}
  writeIndex(items:Definition[]) {return replace(this.registry,json(items))}
  async load(warn:(e:unknown)=>void) {
    let items:Definition[]=[]
    await directory(this.root, true)
    await directory(join(this.root, 'workspaces'), true)
    try {
      if (!(await lstat(this.registry)).isFile()) throw Error('工作区索引无效')
      items = registry.parse(JSON.parse(await readFile(this.registry, 'utf8')))
    } catch (error) {
      if (!(error instanceof Error && 'code' in error && error.code === 'ENOENT')) throw error
    }
    for (const ws of items) {
      try {
        const types = await this.read(ws.id, 'dsh-event-scripts.d.ts')
        if (revision(types.text.replaceAll('\r\n','\n')) === originalTypes || revision(types.text.replaceAll('\r\n','\n')) === '6c241b9bf98e176139616244eb9914fe37b49e42df26e860ed6e4de454df0e66') await replace(types.absolutePath, __HOOK_TYPES__)
      } catch (error) { warn(error) }
    }
    return items
  }

  async base(id: string, create = false) {
    const parent = await directory(join(await directory(this.root), 'workspaces'))
    return directory(join(parent, id), create)
  }

  async init(id: string) {
    const root = await this.base(id, true)
    const src = await directory(join(root, 'src'), true)
    await directory(join(src, 'hooks'), true)
    await directory(join(src, 'utils'), true)
    const files = {
      'package.json': json({ name: `events-${id}`, private: true, type: 'module' }),
      'tsconfig.json': json({ compilerOptions: { strict: true, types:[], lib:['ES2022'], target: 'ES2022', module: 'NodeNext', noEmit: true,
        allowImportingTsExtensions: true, paths: { 'dsh-event-scripts': ['./dsh-event-scripts.d.ts'] } }, include: ['src', '*.d.ts'] }),
      'dsh-event-scripts.d.ts': __HOOK_TYPES__,
    }
    for (const [name, body] of Object.entries(files)) await writeFile(join(root, name), body, { flag: 'wx' })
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
