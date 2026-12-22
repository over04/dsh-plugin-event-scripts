import { file, tree } from '../../shared/protocol.js'
import { call } from '../platform/host.js'
import type { Tab, Project, ProjectContext } from './project.js'

export class Tabs {
  discard?:Tab
  constructor(private context:ProjectContext) {}

  async refresh() {
    const project = this.context.project
    if (!project) return
    const tab = project.active
    if (tab && !tab.dirty && !tab.saving) void this.reloadClean(project, tab)
    const seq = ++project.sequence
    project.loading = true
    this.context.publish()
    try {
      const items = await call({ op:'tree', id:this.context.current }, tree, this.context.signal)
      if (seq === project.sequence) project.files = items
    } catch (error) { this.context.fail(error) }
    finally { if (seq === project.sequence) { project.loading = false; this.context.publish() } }
  }

  private async reloadClean(project: Project, tab: Tab) {
    const previous = tab.revision, path = tab.path
    try {
      const disk = await call({op:'read', id:this.context.current, path}, file, this.context.signal)
      if (tab.path !== path || disk.revision === previous || tab.dirty || tab.saving || tab.revision !== previous) return
      const index = project.tabs.indexOf(tab)
      if (index < 0) return
      const updated = { ...tab, ...disk, state: undefined }
      project.tabs[index] = updated
      if (project.active === tab) project.active = updated
      this.context.publish()
    } catch (error) { this.context.fail(error) }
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
    } catch (error) { this.context.fail(error) }
    finally { tab.saving = false; this.context.publish() }
  }
}
