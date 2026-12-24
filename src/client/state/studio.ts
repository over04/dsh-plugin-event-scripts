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
  refreshing=false
  private request=0
  pane: 'projects' | 'files' | 'editor' = 'projects'
  debug = false
  tool?:{tab:import('../toolbox/common.js').ToolTab;id:string;intent?:string}
  openTool(tab:import('../toolbox/common.js').ToolTab,id=this.current,intent?:string){
    this.debug=false;this.tool={tab,id,intent};this.publish()
  }
  closeTool(){this.tool=undefined;this.publish()}
  format?:()=>void
  jump?:{path:string;line:number;column:number}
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
    this.tool=undefined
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

  async load(catalogOnly=false,manual=false) {
    const revision = this.changes, request=++this.request
    this.refreshing=true;this.publish()
    try {
      const items = await call({op:'list'}, catalog, this.controller.signal)
      if (request!==this.request || revision !== this.changes) return
      this.catalog = items
      if (this.edit && this.edit!=='new' && !items.some(w=>w.id===this.edit)) this.edit=undefined
      if (manual) this.notify('工作区和脚本已刷新',true)
      if (this.current && items.some(w=>w.id===this.current)) {
        if(!catalogOnly)await this.tabs.refresh()
        return
      }
      if(this.project?.tabs.some(t=>t.dirty)){this.notify('原工作区已移除，未保存的草稿已保留，请先复制或恢复工作区');return}
      if(!items.length){this.current='';this.pane='projects';return}
      const previous = this.current || pref('workspace')
      const current = items.find(w => w.id === previous) ?? items[0]
      if (current) this.choose(current.id, false)
    } catch (error) { this.fail(error) }
    finally { if(request===this.request){this.loading = false;this.refreshing=false;this.publish()} }
  }

  forget(id:string){
    this.projects.delete(id);if(this.files.clipboard?.id===id)this.files.clipboard=undefined
    if(this.current===id){this.current='';this.pane='projects'}
    if(this.edit===id)this.edit=undefined
  }
  choose(id: string, reveal = true) {
    this.current = id
    if (!this.projects.has(id)) this.projects.set(id, new Project())
    pref('workspace', id)
    if (reveal) this.pane = 'files'
    void this.tabs.refresh()
  }

  async change(action: Change) {
    const input=action.op==='create'?action:{...action,expected:action.expected??this.catalog.find(w=>w.id===action.id)?.revision}
    const result = await call(input, changeResult, this.controller.signal)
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
