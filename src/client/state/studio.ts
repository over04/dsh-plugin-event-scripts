import { catalog, changeResult, problem, type Change, type Workspace } from '../../shared/protocol.js'
import { call } from '../platform/host.js'
import type { Source } from '../platform/native.js'
import { emptyFilter, pref, Project, type FileContext } from './project.js'
import { Tabs } from './tabs.js'
import { Files } from './files.js'

/** Lives as long as the plugin, including across navigation to another main panel. */
export class Studio implements FileContext {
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
  readonly tabs=new Tabs(this)
  readonly files:Files = new Files(this,this.tabs)
  get busy():boolean {return this.files.managing}
  get signal() {return this.controller.signal}
  projectFor(id:string) {return this.projects.get(id)}
  replaceCatalog(items:Workspace[]) {this.catalog=items;this.changes++}
  filters = {...emptyFilter}
  notice?: { text: string; success: boolean }
  query = ''
  edit?: string
  hookEntry?: string
  switching = new Set<string>()
  openDirectory?: (root:string)=>Promise<void>
  opening=false
  async openInDSH(id:string) {
    const ws=this.catalog.find(w=>w.id===id)
    if (!ws||!this.openDirectory||this.opening) return
    this.opening=true;this.publish()
    try {await this.openDirectory(ws.root)}
    catch (error) {this.fail(error)}
    finally {this.opening=false;this.publish()}
  }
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

  async load(catalogOnly=false) {
    const revision = this.changes
    try {
      const items = await call({op:'list'}, catalog, this.controller.signal)
      if (revision !== this.changes) return
      this.catalog = items
      if (catalogOnly && this.current) return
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
    void this.tabs.refresh()
  }

  async change(action: Change) {
    const result = await call(action, changeResult, this.controller.signal)
    this.replaceCatalog(result.catalog)
    if (action.op === 'create' || result.entry) {
      this.edit = undefined
      this.hookEntry = undefined
      if (action.op === 'create') this.query = ''
      this.choose(result.id)
      if (result.entry && this.project) {
        this.project.query = ''
        const parts = result.entry.split('/')
        for (let i=1; i<parts.length; i++) this.project.closed.delete(parts.slice(0,i).join('/'))
        await this.tabs.open(result.entry)
      }
    }
    this.publish()
  }

}
