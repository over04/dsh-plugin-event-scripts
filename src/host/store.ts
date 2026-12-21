import { createHash, randomUUID } from 'node:crypto'
import { lstat, readFile, rename, stat, unlink, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { dshPath } from '@deepseek-ai/dsh-home-paths'
import { z } from 'zod'
import { registry, entryFor, events, plugin, type Change, type FileAction, type Hook, type Workspace } from '../shared/protocol.js'
import { manageFiles } from './file-actions.js'
import { workerTask } from './worker.js'
import type { DebugLogs } from './logs.js'
import { directory, listFiles, maxBytes, readText, resolveFile } from './files.js'

declare const __HOOK_TYPES__: string
const json = (value: unknown) => JSON.stringify(value, null, 2) + '\n'
const revision = (text: string) => createHash('sha256').update(text).digest('hex')
// Fingerprint of the unedited 0.0.1 declaration (normalized to LF).
const originalTypes = '080909b58588ab51d07cc1f0a1370a49135a21f32fe7a518166388ed96e940fa'
const checks = z.object({
  failures:z.array(z.object({id:z.uuid(),error:z.string()})),
  verified:z.array(z.object({id:z.uuid(),files:z.array(z.object({path:z.string(),version:z.string()}))})),
})
type Verification = {entry:string; event:Hook['event']; files:z.infer<typeof checks>['verified'][number]['files']}

function template(event: Hook['event']) {
  const { handler } = events[event]
  return `import type { ${handler} } from 'dsh-event-scripts'\n\nconst handler: ${handler} = async (event, ctx) => {\n` +
    "  // ctx.ui.notify.info('已触发 ' + ctx.hook.name)\n" +
    (event === 'prompt.afterSend' ? '  // 提示词已发送，事件只读，返回值不影响已发送的消息。\n  void event\n'
      : '  // 返回 event 继续处理，返回 null 拦截本次操作。\n  return event\n') + '}\n\nexport default handler\n'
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
  private workspaces: Omit<Workspace, 'root'>[] = []
  private lifetime = new AbortController()
  private checked = new Map<string,Verification>()
  private queue: Promise<void> = Promise.resolve()
  readonly ready: Promise<void>

  constructor(private warn: (error: unknown) => void, private notify: (text:string) => void, private logs:DebugLogs) {
    this.ready = this.load()
  }

  dispose() { this.lifetime.abort() }

  private async load() {
    await directory(this.root, true)
    await directory(join(this.root, 'workspaces'), true)
    try {
      if (!(await lstat(this.registry)).isFile()) throw Error('工作区索引无效')
      this.workspaces = registry.parse(JSON.parse(await readFile(this.registry, 'utf8')))
    } catch (error) {
      if (!(error instanceof Error && 'code' in error && error.code === 'ENOENT')) throw error
    }
    for (const ws of this.workspaces) {
      try {
        const types = await this.read(ws.id, 'dsh-event-scripts.d.ts')
        if (revision(types.text.replaceAll('\r\n','\n')) === originalTypes) await replace(types.absolutePath, __HOOK_TYPES__)
      } catch (error) { this.warn(error) }
    }
    const failures = await this.check(this.workspaces)
    if (failures.length) {
      await replace(this.registry, json(this.workspaces))
      this.report(failures)
    }
  }

  private async check(items: Omit<Workspace, 'root'>[], only?: Hook, sessionId?:string) {
    const jobs = items.filter(ws => ws.enabled).map(ws => ({
      root:join(this.root,'workspaces',ws.id),
      hooks:ws.hooks.filter(h => h.enabled && (!only || only === h)).map(h => ({...h,handler:events[h.event].handler})),
    })).filter(job => job.hooks.length)
    if (!jobs.length) return []
    const result = await workerTask({ compile:jobs }, this.lifetime.signal, 60, value => ({result:checks.parse(value)}))
    this.lifetime.signal.throwIfAborted()
    const errors = new Map(result.failures.map(issue => [issue.id,issue.error]))
    const verified = new Map(result.verified.map(item => [item.id,item.files]))
    const failures: string[] = []
    for (const ws of items) for (const hook of ws.hooks) {
      const files = verified.get(hook.id)
      if (files) this.checked.set(hook.id,{entry:hook.entry,event:hook.event,files})
      const error = errors.get(hook.id)
      if (!error) continue
      this.checked.delete(hook.id)
      hook.enabled = false
      hook.error = error.slice(0,1000)
      this.logs.append(ws, hook, 'compile', 'error', hook.error, sessionId)
      failures.push(`${ws.name} / ${hook.name}：${hook.error}`)
    }
    return failures
  }

  private report(failures: string[]) {
    if (!failures.length) return
    for (const failure of failures) this.warn(`编译失败，已停用 ${failure}`)
    const prefix = failures.length > 1 ? `编译失败，已停用 ${failures.length} 个 Hook` : `编译失败，已停用 Hook`
    this.notify(`${prefix} · ${failures[0]}`)
  }

  // Validate only changed code, including local imports edited outside the workbench.
  private async fresh(hook:Hook) {
    const cached = this.checked.get(hook.id)
    if (!cached || cached.entry !== hook.entry || cached.event !== hook.event) return false
    for (const file of cached.files) {
      const s = await stat(file.path).catch(() => undefined)
      if ((s ? `${s.size}:${s.mtimeMs}:${s.ctimeMs}` : '') !== file.version) return false
    }
    return true
  }

  private active(id:string, expected:Hook) {
    const ws = this.get(id)
    return ws.enabled && ws.hooks.some(h => h.id === expected.id && h.enabled && h.entry === expected.entry && h.event === expected.event)
  }

  async prepare(id:string, hook:Hook, signal:AbortSignal, sessionId:string) {
    if (!this.active(id,hook)) return
    if (!await this.fresh(hook)) {
      await this.locked(async () => {
        if (signal.aborted || !this.active(id,hook) || await this.fresh(hook)) return
        const next = structuredClone(this.workspaces)
        const ws = this.get(id,next)
        const failures = await this.check([ws],ws.hooks.find(h => h.id === hook.id),sessionId)
        if (!failures.length) return
        this.workspaces = next
        this.report(failures)
        await replace(this.registry,json(next)).catch(this.warn)
      })
    }
    if (signal.aborted || !this.active(id,hook)) return
    return this.resolve(id,hook.entry)
  }

  disable(id:string, hook:Hook, reason:string) {
    return this.locked(async () => {
      if (this.lifetime.signal.aborted || !this.active(id,hook)) return
      const next = structuredClone(this.workspaces)
      const ws = this.get(id,next)
      const item = ws.hooks.find(h => h.id === hook.id)!
      item.enabled = false
      item.error = reason.slice(0,1000)
      this.checked.delete(item.id)
      this.workspaces = next
      this.notify(`调用失败，已停用 Hook · ${ws.name} / ${item.name}：${item.error}`)
      await replace(this.registry,json(next)).catch(this.warn)
    })
  }

  list(): Workspace[] { return this.workspaces.map(ws => ({ ...ws, root: join(this.root, 'workspaces', ws.id) })) }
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
      let failures: string[] = []
      if (action.op === 'create' || action.op === 'rename') {
        if (next.some(w => w.id !== id && w.name === action.name)) throw Error('工作区名称已存在')
        if (action.op === 'create') {
          await this.init(id)
          next.push({ id, name: action.name, enabled:true, hooks: [] })
        } else this.get(id, next).name = action.name
      } else {
        const ws = this.get(id, next)
        const { hooks } = ws
        if (action.op === 'workspace') {
          ws.enabled = action.enabled
          if (ws.enabled) failures = await this.check([ws])
        } else if (action.op === 'add' || action.op === 'bind') {
          entry = action.op === 'add' ? entryFor(action.filename) : action.path
          if (hooks.some(h => h.entry === entry)) throw Error('入口文件名已使用')
          if (action.op === 'bind') {
            await this.read(id, entry)
          } else {
            const path = await this.resolve(id, entry, true)
            try { await writeFile(path, template(action.event), { flag: 'wx', mode: 0o600 }) }
            catch (error) {
              if (error instanceof Error && 'code' in error && error.code === 'EEXIST') throw Error('文件已存在，入口文件名不能重复')
              throw error
            }
            createdFile = path
          }
          const hook = { id: randomUUID(), entry, name: action.name, event: action.event, enabled: true }
          hooks.push(hook)
          if (action.op === 'bind') failures = await this.check([ws], hook)
        } else {
          const item = hooks.find(h => h.id === action.hookId)
          if (!item) throw Error('Hook 不存在或已移除')
          if (action.op === 'edit') { item.name = action.name; item.event = action.event }
          else if (action.op === 'enable') {
            item.enabled = action.enabled
            if (item.enabled) {
              delete item.error
              failures = await this.check([ws], item)
            }
          } else { hooks.splice(hooks.indexOf(item), 1); this.checked.delete(item.id) }
        }
      }
      try { await replace(this.registry, json(next)) }
      catch (error) { if (createdFile) await unlink(createdFile).catch(() => {}); throw error }
      this.workspaces = next
      this.report(failures)
      return { id, catalog: this.list(), entry }
    })
  }

  files(action:FileAction) {
    return this.locked(async () => {
      const next = structuredClone(this.workspaces)
      const ws = this.get(action.id, next)
      const target = 'to' in action ? this.get(action.to, next) : ws
      const root = await this.base(ws.id)
      const path = await manageFiles(action, root, ws === target ? root : await this.base(target.id), ws, target, async () => {
        await replace(this.registry, json(next))
        for (const h of this.get(ws.id).hooks) this.checked.delete(h.id)
        this.workspaces = next
      })
      return {catalog:this.list(), path}
    })
  }

  async tree(id: string) {
    this.get(id)
    return listFiles(await this.base(id))
  }

  async resolve(id: string, path: string, creating = false) {
    this.get(id)
    return resolveFile(await this.base(id), path, creating)
  }

  async read(id: string, path: string) {
    const absolutePath = await this.resolve(id, path)
    const text = await readText(absolutePath)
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
