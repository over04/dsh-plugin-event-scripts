import { createHash, randomUUID } from 'node:crypto'
import { lstat, mkdir, readFile, readdir, rename, unlink, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { dshPath } from '@deepseek-ai/dsh-home-paths'
import { catalog, entryFor, events, plugin, type Change, type Hook, type Workspace, type Tree } from '../shared/protocol.js'

declare const __HOOK_TYPES__: string
const json = (value: unknown) => JSON.stringify(value, null, 2) + '\n'
const revision = (text: string) => createHash('sha256').update(text).digest('hex')
const editable = /\.(?:[cm]?[jt]s|tsx|jsx|json|md|txt|ya?ml|css)$/i
const maxBytes = 1024 * 1024
const valid = (part: string) => !!part && !part.startsWith('.') && part !== 'node_modules' && !/[\\:\x00-\x1f]/.test(part)

function template(event: Hook['event']) {
  const { handler } = events[event]
  return `import type { ${handler} } from 'dsh-event-scripts'\n\nconst handler: ${handler} = async (event) => {\n` +
    (event === 'prompt.afterSend' ? '  // 提示词已发送，事件只读，返回值不影响已发送的消息。\n  void event\n'
      : '  // 返回 event 继续处理，返回 null 拦截本次操作。\n  return event\n') + '}\n\nexport default handler\n'
}

async function directory(path: string, create = false) {
  if (create) await mkdir(path, { recursive: true, mode: 0o700 })
  if (!(await lstat(path)).isDirectory()) throw Error('工作区目录无效，不支持符号链接')
  return path
}

async function replace(path: string, data: string) {
  const tmp = `${path}.${randomUUID()}.tmp`
  await writeFile(tmp, data, { flag: 'wx', mode: 0o600 })
  try { await rename(tmp, path) }
  catch (error) { await unlink(tmp).catch(() => {}); throw error }
}

/** One private registry, outside the trees exposed to the file editor. */
export class Store {
  private root = dshPath('data', plugin)
  private registry = join(this.root, 'workspaces.json')
  private workspaces: Workspace[] = []
  private queue: Promise<void> = Promise.resolve()
  readonly ready = this.load()

  private async load() {
    await directory(this.root, true)
    await directory(join(this.root, 'workspaces'), true)
    try {
      if (!(await lstat(this.registry)).isFile()) throw Error('工作区索引无效')
      this.workspaces = catalog.parse(JSON.parse(await readFile(this.registry, 'utf8')))
    } catch (error) {
      if (!(error instanceof Error && 'code' in error && error.code === 'ENOENT')) throw error
    }
  }

  list() { return this.workspaces }
  private get(id: string, all = this.workspaces) {
    const item = all.find(w => w.id === id)
    if (!item) throw Error('工作区不存在或已移除')
    return item
  }

  private locked<T>(task: () => Promise<T>) {
    const result = this.queue.then(task)
    this.queue = result.then(() => {}, () => {})
    return result
  }

  private async base(id: string, create = false) {
    const parent = await directory(join(await directory(this.root), 'workspaces'))
    return directory(join(parent, id), create)
  }

  private async init(id: string) {
    const root = await this.base(id, true)
    const src = await directory(join(root, 'src'), true)
    await directory(join(src, 'hooks'), true)
    await directory(join(src, 'utils'), true)
    const files = {
      'package.json': json({ name: `events-${id}`, private: true, type: 'module' }),
      'tsconfig.json': json({ compilerOptions: { strict: true, target: 'ES2022', module: 'NodeNext', noEmit: true,
        allowImportingTsExtensions: true, paths: { 'dsh-event-scripts': ['./dsh-event-scripts.d.ts'] } }, include: ['src', '*.d.ts'] }),
      'dsh-event-scripts.d.ts': __HOOK_TYPES__,
    }
    for (const [name, body] of Object.entries(files)) await writeFile(join(root, name), body, { flag: 'wx' })
  }

  change(action: Change) {
    return this.locked(async () => {
      const next = structuredClone(this.workspaces)
      const id = action.op === 'create' ? randomUUID() : action.id
      let entry: string | undefined
      let createdFile: string | undefined
      if (action.op === 'create' || action.op === 'rename') {
        if (next.some(w => w.id !== id && w.name === action.name)) throw Error('工作区名称已存在')
        if (action.op === 'create') {
          await this.init(id)
          next.push({ id, name: action.name, hooks: [] })
        } else this.get(id, next).name = action.name
      } else {
        const { hooks } = this.get(id, next)
        if (action.op === 'add') {
          entry = entryFor(action.filename)
          if (hooks.some(h => h.entry === entry)) throw Error('入口文件名已使用')
          const path = await this.resolve(id, entry, true)
          try { await writeFile(path, template(action.event), { flag: 'wx', mode: 0o600 }) }
          catch (error) {
            if (error instanceof Error && 'code' in error && error.code === 'EEXIST') throw Error('文件已存在，入口文件名不能重复')
            throw error
          }
          createdFile = path
          hooks.push({ id: randomUUID(), entry, name: action.name, event: action.event, enabled: true })
        } else {
          const item = hooks.find(h => h.id === action.hookId)
          if (!item) throw Error('Hook 不存在或已移除')
          if (action.op === 'edit') { item.name = action.name; item.event = action.event }
          else if (action.op === 'enable') item.enabled = action.enabled
          else hooks.splice(hooks.indexOf(item), 1)
        }
      }
      try { await replace(this.registry, json(next)) }
      catch (error) { if (createdFile) await unlink(createdFile).catch(() => {}); throw error }
      this.workspaces = next
      return { id, catalog: next, entry }
    })
  }

  async tree(id: string) {
    this.get(id)
    const result: Tree = []
    const visit = async (dir: string, prefix: string) => {
      const items = await readdir(dir, { withFileTypes: true })
      items.sort((a,b) => Number(b.isDirectory()) - Number(a.isDirectory()) || a.name.localeCompare(b.name))
      for (const item of items) {
        if (!valid(item.name) || item.isSymbolicLink()) continue
        const path = prefix + item.name
        if (result.length >= 3000) throw Error('项目文件过多，最多显示 3000 个条目')
        if (item.isDirectory()) {
          result.push({ path, directory: true })
          await visit(await directory(join(dir, item.name)), path + '/')
        } else if (item.isFile() && editable.test(path)) result.push({ path, directory: false })
      }
    }
    await visit(await this.base(id), '')
    return result
  }

  async resolve(id: string, path: string, creating = false) {
    this.get(id)
    const parts = path.split('/')
    if (!editable.test(path) || !parts.every(valid)) throw Error('无效的工作区路径')
    let dir = await this.base(id)
    for (const name of parts.slice(0,-1)) dir = await directory(join(dir, name), creating)
    const absolute = join(dir, parts[parts.length - 1])
    if (!creating) {
      const info = await lstat(absolute)
      if (!info.isFile() || info.nlink !== 1 || info.size > maxBytes) throw Error('仅支持 1 MB 以内的常规文本文件')
    }
    return absolute
  }

  async read(id: string, path: string) {
    const absolutePath = await this.resolve(id, path)
    const text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(await readFile(absolutePath))
    return { path, absolutePath, text, revision: revision(text) }
  }

  save(id: string, path: string, expected: string, text: string) {
    return this.locked(async () => {
      const current = await this.read(id, path)
      if (current.revision !== expected) throw Error('文件已被其他编辑器修改，本次保存已取消。重新打开前需先备份当前改动。')
      if (Buffer.byteLength(text) > maxBytes) throw Error('文件不能超过 1 MB')
      await replace(current.absolutePath, text)
      return { ...current, text, revision: revision(text) }
    })
  }
}
