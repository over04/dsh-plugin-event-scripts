import type { EditorState } from '@codemirror/state'
import { catalog, changeResult, file, fileResult, problem, tree, type Change, type FileAction, type FileItem, type ScriptFile, type Tree, type Workspace } from '../shared/protocol.js'
import { parentOf, under } from '../shared/path.js'
import { call } from './host.js'
import type { Source } from './native.js'

export interface Tab extends ScriptFile {
  state?: EditorState
  top: number
  left: number
  dirty: boolean
  saving: boolean
}
export const emptyFilter = {workspace:'', hook:'', event:'', dsh:'', session:'', level:'', query:''}
export type FilePrompt = Extract<FileAction,{kind:'delete'|'new'}>
export type Clip = FileItem & {kind:'move' | 'copy'}
export class Project {
  files: Tree = []
  active?: Tab
  tabs: Tab[] = []
  closed = new Set<string>()
  query = ''
  scroll = 0
  sequence = 0
  opening = 0
  loading = false
}

export function pref(key: string, value?: string) {
  try {
    if (value !== undefined) localStorage.setItem(`event-scripts:${key}`, value)
    return localStorage.getItem(`event-scripts:${key}`)
  } catch { return null }
}

/** Lives as long as the plugin, including across navigation to another main panel. */
export class Studio {
  private listeners = new Set<() => void>()
  private projects = new Map<string, Project>()
  private revision = 0
  private controller = new AbortController()
  private changes = 0
  catalog: Workspace[] = []
  current = ''
  loading = true
  pane: 'projects' | 'files' | 'editor' = 'projects'
  debug = false
  directory?: {sessions:Source; workspaces:Source}
  filters = {...emptyFilter}
  clipboard?: Clip
  filePrompt?: FilePrompt
  managing = false
  notice?: { text: string; success: boolean }
  query = ''
  edit?: string
  hookEntry?: string
  switching = new Set<string>()
  discard?: Tab
  subscribe = (listener: () => void) => { this.listeners.add(listener); return () => { this.listeners.delete(listener) } }
  snapshot = () => this.revision
  publish = () => { this.revision++; for (const fn of this.listeners) fn() }
  dispose() { this.controller.abort(); this.listeners.clear(); this.projects.clear() }
  get workspace() { return this.catalog.find(w => w.id === this.current) }
  get project() { return this.projects.get(this.current) }
  notify(text: string, success = false) { this.notice = { text, success }; this.publish() }
  fail = (error: unknown) => { if (!this.controller.signal.aborted) this.notify(problem(error)) }

  showDebug(workspace = '', hook = '') {
    if (workspace) this.filters = {...emptyFilter,workspace,hook}
    this.debug = true
    this.publish()
  }

  settings(id?: string, entry?: string) {
    this.edit = id
    this.hookEntry = entry
    this.publish()
  }

  async toggleWorkspace(id: string, enabled: boolean) {
    if (this.switching.has(id)) return
    this.switching.add(id)
    this.publish()
    try { await this.change({op:'workspace', id, enabled}) }
    catch (error) { this.fail(error) }
    finally { this.switching.delete(id); this.publish() }
  }

  async load() {
    const revision = this.changes
    try {
      const items = await call({op:'list'}, catalog, this.controller.signal)
      if (revision !== this.changes) return
      this.catalog = items
      const previous = this.current || pref('workspace')
      const current = items.find(w => w.id === previous) ?? items[0]
      if (current) this.choose(current.id, false)
    } catch (error) { this.fail(error) }
    finally { this.loading = false; this.publish() }
  }

  choose(id: string, reveal = true) {
    this.current = id
    if (!this.projects.has(id)) this.projects.set(id, new Project())
    pref('workspace', id)
    if (reveal) this.pane = 'files'
    void this.refresh()
  }

  async refresh() {
    const project = this.project
    if (!project) return
    const tab = project.active
    if (tab && !tab.dirty && !tab.saving) void this.reloadClean(project, tab)
    const seq = ++project.sequence
    project.loading = true
    this.publish()
    try {
      const items = await call({ op:'tree', id:this.current }, tree, this.controller.signal)
      if (seq === project.sequence) project.files = items
    } catch (error) { this.fail(error) }
    finally { if (seq === project.sequence) { project.loading = false; this.publish() } }
  }

  private async reloadClean(project: Project, tab: Tab) {
    const previous = tab.revision, path = tab.path
    try {
      const disk = await call({op:'read', id:this.current, path}, file, this.controller.signal)
      if (tab.path !== path || disk.revision === previous || tab.dirty || tab.saving || tab.revision !== previous) return
      const index = project.tabs.indexOf(tab)
      if (index < 0) return
      const updated = { ...tab, ...disk, state: undefined }
      project.tabs[index] = updated
      if (project.active === tab) project.active = updated
      this.publish()
    } catch (error) { this.fail(error) }
  }

  async change(action: Change) {
    const result = await call(action, changeResult, this.controller.signal)
    this.changes++
    this.catalog = result.catalog
    if (action.op === 'create' || result.entry) {
      this.edit = undefined
      this.hookEntry = undefined
      if (action.op === 'create') this.query = ''
      this.choose(result.id)
      if (result.entry && this.project) {
        this.project.query = ''
        const parts = result.entry.split('/')
        for (let i=1; i<parts.length; i++) this.project.closed.delete(parts.slice(0,i).join('/'))
        await this.open(result.entry)
      }
    }
    this.publish()
  }

  promptFile(item:FileItem, kind:'file'|'folder'|'delete') {
    if (this.managing) return
    this.filePrompt = kind === 'delete' ? {...item,kind} : {kind:'new',id:item.id,
      directory:kind === 'folder',folder:item.directory ? item.path : parentOf(item.path),name:''}
    this.publish()
  }

  clip(item:FileItem, kind:Clip['kind']) {
    this.clipboard = {...item,kind}
    this.notify(`${kind === 'move' ? '已剪切' : '已复制'} ${item.path}`, true)
  }

  paste(item:FileItem) {
    const clip = this.clipboard
    if (clip) void this.manage({...clip,to:item.id,folder:item.directory ? item.path : parentOf(item.path)}).catch(this.fail)
  }

  async manage(action:FileAction) {
    if (this.managing) return
    const src = this.projects.get(action.id)
    const targetId = 'to' in action ? action.to : action.id
    const removed = action.kind === 'delete' || action.kind === 'move'
    const affected = removed ? src?.tabs.filter(tab => under(tab.path,action.path)) ?? [] : []
    if (affected.some(t => t.saving || t.dirty)) throw Error('请先保存改动，再移动或删除')
    this.managing = true
    this.publish()
    try {
      const result = await call({op:'files',action}, fileResult, this.controller.signal)
      this.catalog = result.catalog
      this.changes++
      this.filePrompt = undefined
      if (removed) {
        if (this.clipboard?.id === action.id && under(this.clipboard.path,action.path)) this.clipboard = undefined
        if (src) {
          src.opening++
          src.sequence++
          src.loading = false
          src.closed = new Set([...src.closed].filter(p => !under(p,action.path)))
          if (action.kind === 'move' && result.path && targetId === action.id) {
            const root = this.catalog.find(ws => ws.id === targetId)!.root
            for (const tab of affected) {
              tab.path = result.path + tab.path.slice(action.path.length)
              tab.state = undefined
              tab.absolutePath = root.startsWith('/') ? `${root}/${tab.path}` : `${root}\\${tab.path.replaceAll('/','\\')}`
            }
          } else {
            src.tabs = src.tabs.filter(t => !affected.includes(t))
            if (src.active && affected.includes(src.active)) src.active = src.tabs.at(-1)
          }
        }
      }
      if (targetId !== this.current) this.choose(targetId)
      else void this.refresh()
      const project = this.project
      if (project && result.path) {
        project.query = ''
        for (let p = result.path; p; p = parentOf(p)) project.closed.delete(p)
        if (action.kind === 'new' && !action.directory) await this.open(result.path)
        else if (this.pane !== 'editor' || !project.active) this.pane = 'files'
      }
      if (!project?.active) this.pane = 'files'
      if (action.kind === 'move' || action.kind === 'copy') this.notify(`已粘贴到 ${result.path}`,true)
      else if (action.kind === 'delete') this.notify(`已删除 ${action.path}`,true)
    } finally { this.managing = false; this.publish() }
  }

  activate(path: string, directory: boolean) {
    if (!directory) { void this.open(path); return }
    const project = this.project
    if (!project) return
    if (project.closed.has(path)) project.closed.delete(path)
    else project.closed.add(path)
    this.publish()
  }

  async open(path: string) {
    const project = this.project
    if (!project) return
    const seq = ++project.opening
    let tab = project.tabs.find(t => t.path === path)
    if (!tab) {
      try {
        const content = await call({op:'read', id:this.current, path}, file, this.controller.signal)
        if (project.opening !== seq) return
        tab = { ...content, top:0, left:0, dirty:false, saving:false }
        project.tabs.push(tab)
      } catch (error) { this.fail(error); return }
    }
    project.active = tab
    if (this.project === project) this.pane = 'editor'
    this.publish()
  }

  close(tab: Tab, force = false) {
    const project = this.project
    if (!project || tab.saving) return
    if (tab.dirty && !force) { this.discard = tab; this.publish(); return }
    this.discard = undefined
    const i = project.tabs.indexOf(tab)
    if (i === -1) return
    project.tabs.splice(i, 1)
    if (project.active === tab) project.active = project.tabs[i] ?? project.tabs[i-1]
    if (!project.active) this.pane = 'files'
    this.publish()
  }

  async save(tab: Tab) {
    if (this.managing || !tab.dirty || tab.saving || !tab.state || !this.project?.tabs.includes(tab)) return
    tab.saving = true
    this.publish()
    const text = tab.state.sliceDoc()
    try {
      const saved = await call({op:'save', id:this.current, path:tab.path, revision:tab.revision, text}, file, this.controller.signal)
      tab.revision = saved.revision
      tab.text = text
      tab.dirty = tab.state.sliceDoc() !== text
      this.notify('文件已保存', true)
    } catch (error) { this.fail(error) }
    finally { tab.saving = false; this.publish() }
  }
}
