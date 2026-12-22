import { fileResult, type FileAction, type FileItem } from '../../shared/protocol.js'
import { parentOf, under } from '../../shared/path.js'
import { call } from '../platform/host.js'
import type { FileContext, FilePrompt, Clip } from './project.js'
import type { Tabs } from './tabs.js'

export class Files {
  clipboard?:Clip
  filePrompt?:FilePrompt
  managing=false
  constructor(private context:FileContext, private tabs:Tabs) {}

  promptFile(item:FileItem, kind:'file'|'folder'|'delete') {
    if (this.managing) return
    this.filePrompt = kind === 'delete' ? {...item,kind} : {kind:'new',id:item.id,
      directory:kind === 'folder',folder:item.directory ? item.path : parentOf(item.path),name:''}
    this.context.publish()
  }

  clip(item:FileItem, kind:Clip['kind']) {
    this.clipboard = {...item,kind}
    this.context.notify(`${kind === 'move' ? '已剪切' : '已复制'} ${item.path}`, true)
  }

  paste(item:FileItem) {
    const clip = this.clipboard
    if (clip) void this.manage({...clip,to:item.id,folder:item.directory ? item.path : parentOf(item.path)}).catch(this.context.fail)
  }

  async manage(action:FileAction) {
    if (this.managing) return
    const src = this.context.projectFor(action.id)
    const targetId = 'to' in action ? action.to : action.id
    const removed = action.kind === 'delete' || action.kind === 'move'
    const affected = removed ? src?.tabs.filter(tab => under(tab.path,action.path)) ?? [] : []
    if (affected.some(t => t.saving || t.dirty)) throw Error('请先保存改动，再移动或删除')
    this.managing = true
    this.context.publish()
    try {
      const result = await call({op:'files',action}, fileResult, this.context.signal)
      this.context.replaceCatalog(result.catalog)
      this.filePrompt = undefined
      if (removed) {
        if (this.clipboard?.id === action.id && under(this.clipboard.path,action.path)) this.clipboard = undefined
        if (src) {
          src.opening++
          src.sequence++
          src.loading = false
          src.closed = new Set([...src.closed].filter(p => !under(p,action.path)))
          if (action.kind === 'move' && result.path && targetId === action.id) {
            const root = this.context.catalog.find(ws => ws.id === targetId)!.root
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
      if (targetId !== this.context.current) this.context.choose(targetId)
      else void this.tabs.refresh()
      const project = this.context.project
      if (project && result.path) {
        project.query = ''
        for (let p = result.path; p; p = parentOf(p)) project.closed.delete(p)
        if (action.kind === 'new' && !action.directory) await this.tabs.open(result.path)
        else if (this.context.pane !== 'editor' || !project.active) this.context.pane = 'files'
      }
      if (!project?.active) this.context.pane = 'files'
      if (action.kind === 'move' || action.kind === 'copy') this.context.notify(`已粘贴到 ${result.path}`,true)
      else if (action.kind === 'delete') this.context.notify(`已删除 ${action.path}`,true)
    } finally { this.managing = false; this.context.publish() }
  }
}
