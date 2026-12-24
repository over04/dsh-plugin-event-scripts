import { file, tree } from '../../shared/protocol.js'
import { call } from '../platform/host.js'
import type { Tab, Project, ProjectContext } from './project.js'

export class Tabs {
  discard?:Tab
  constructor(private context:ProjectContext) {}

  async refresh() {
    const project = this.context.project
    if (!project) return
    const id=this.context.current
    const seq = ++project.sequence
    project.loading = true
    this.context.publish()
    try {
      const items = await call({ op:'tree', id:this.context.current }, tree, this.context.signal)
      if (seq === project.sequence) {
        project.files = items
        for(const tab of [...project.tabs]){
          if(tab.saving)continue
          if(!items.some(f=>f.path===tab.path)){
            if(tab.dirty)tab.conflict='deleted'
            else if(this.context.project===project&&!this.context.busy)this.close(tab)
          }else if(tab===project.active||tab.dirty)void this.reloadClean(project,tab,id)
        }
      }
    } catch (error) { this.context.fail(error) }
    finally { if (seq === project.sequence) { project.loading = false; this.context.publish() } }
  }

  private async reloadClean(project: Project, tab: Tab,id:string) {
    const previous = tab.revision, path = tab.path
    try {
      const disk = await call({op:'read', id, path}, file, this.context.signal)
      if (tab.path !== path || tab.saving || tab.revision !== previous) return
      if(disk.revision===previous){if(tab.conflict){tab.conflict=undefined;this.context.publish()}return}
      if(tab.dirty){tab.conflict=disk;this.context.publish();return}
      const index = project.tabs.indexOf(tab)
      if (index < 0) return
      const updated = { ...tab, ...disk, conflict:undefined,state: undefined }
      project.tabs[index] = updated
      if (project.active === tab) project.active = updated
      this.context.publish()
    } catch (error) { this.context.fail(error) }
  }


  resolve(tab:Tab,mode:'reload'|'merge'){
    const project=this.context.project,remote=tab.conflict
    if(!remote||remote==='deleted'||!project||tab.saving)return
    const index=project.tabs.indexOf(tab);if(index<0)return
    const next:Tab={...tab,...remote,state:mode==='merge'?tab.state:undefined,dirty:mode==='merge',conflict:undefined}
    project.tabs[index]=next;project.active=next;this.context.publish()
  }
  activate(path: string, directory: boolean) {
    if (!directory) { void this.open(path); return }
    const project = this.context.project
    if (!project) return
    if (project.closed.has(path)) project.closed.delete(path)
    else project.closed.add(path)
    this.context.publish()
  }

  async open(path: string) {
    const project = this.context.project
    if (!project) return
    const seq = ++project.opening
    let tab = project.tabs.find(t => t.path === path)
    if (!tab) {
      try {
        const content = await call({op:'read', id:this.context.current, path}, file, this.context.signal)
        if (project.opening !== seq) return
        tab = { ...content, top:0, left:0, dirty:false, saving:false }
        project.tabs.push(tab)
      } catch (error) { this.context.fail(error); return }
    }
    if(project.tabs.includes(tab)&&tab.state&&!tab.dirty)void this.reloadClean(project,tab,this.context.current)
    project.active = tab
    if (this.context.project === project) this.context.pane = 'editor'
    this.context.publish()
  }

  close(tab: Tab, force = false) {
    const project = this.context.project
    if (!project || tab.saving) return
    if (tab.dirty && !force) { this.discard = tab; this.context.publish(); return }
    this.discard = undefined
    const i = project.tabs.indexOf(tab)
    if (i === -1) return
    project.tabs.splice(i, 1)
    if (project.active === tab) project.active = project.tabs[i] ?? project.tabs[i-1]
    if (!project.active) this.context.pane = 'files'
    this.context.publish()
  }

  async save(tab: Tab) {
    if (this.context.busy || !tab.dirty || tab.saving || !tab.state || !this.context.project?.tabs.includes(tab)) return
    tab.saving = true
    this.context.publish()
    const text = tab.state.sliceDoc()
    try {
      const saved = await call({op:'save', id:this.context.current, path:tab.path, revision:tab.revision, text}, file, this.context.signal)
      tab.revision = saved.revision
      tab.text = text
      tab.dirty = tab.state.sliceDoc() !== text
      this.context.notify('文件已保存', true)
    } catch (error) { this.context.fail(error);if(this.context.project)void this.refresh() }
    finally { tab.saving = false; this.context.publish() }
  }
}
