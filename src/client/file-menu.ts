import type { HTMLAttributes, ReactNode } from 'react'
import { file, isEntry, plugin, type FileItem as Item } from '../shared/protocol.js'
import { parentOf, under } from '../shared/path.js'
import { call, type PanelScope, type Scope } from './host.js'
import { React, observable, openEntry, ui } from './native.js'
import type { Studio } from './studio.js'

// Only explicit conversation actions use a Session; every path is rooted in the captured script project.
const kind = `${plugin}.file`
interface Target { kind: string; value: Item }
interface Action {
  id: string; label: string; icon?: { key: string; src?: string }; separatorBefore?: boolean
  disabled?: boolean; danger?:boolean
  run?: () => void | Promise<void>; children?: Action[]; failureLabel?: string
}
export interface MenuProps {
  useContextMenu?: () => { getTriggerProps(target: Target, attributes: {tabIndex: number}, opener: string): HTMLAttributes<HTMLElement> }
  renderFactorySlot(name: 'contextMenu.button', props: {target: Target; label: string; size:'row'; opener:string}): ReactNode
}
interface FileActions {
  canSaveAs: boolean
  save(source: {url:string; name:string; read(signal: AbortSignal): Promise<Blob>}, mode:'download'|'saveAs'): Promise<{status:'requested'} | {status:'cancelled'} | {status:'saved'; path:string}>
}
interface SessionScope extends Scope {
  uiSession: {adapter:{current:{getSnapshot():{key?: string}}}}
  layout: {selectPanel(id:null):void}
  sessions: {binding(id:string):unknown}
}
export interface MenuScope extends Scope {
  contextMenus: {
    notify(text:string, success?:boolean, action?:Pick<Action,'label'|'failureLabel'|'run'>): void
    resolve(target:{kind:'file'; value:{sessionId:string; path:string}}): {
      source:{ getSnapshot():readonly Action[] }; ready:Promise<void>; select(id:string):void; dispose():void
    }
    register(options:{ id:string; target:string; order:number; resolve(item:Item, signal:AbortSignal): Action[] | Promise<Action[]> }): () => void
  }
  inject(keys:['fileActions'], ready:(scope:Scope & {fileActions: FileActions}) => void): void
  inject(keys:['uiSession','sessions','layout'], ready:(scope:SessionScope) => void): void
}

export function useFileRows({ useContextMenu, renderFactorySlot }: MenuProps) {
  const bindings = useContextMenu?.()
  const prefix = React.useId()
  return (value:Item, label = value.path, button = true) => {
    const target = { kind, value }
    const opener = `${prefix}:${value.id}:${value.path}`
    return {
      trigger:bindings?.getTriggerProps(target, {tabIndex:-1}, opener),
      more:button && bindings ? renderFactorySlot('contextMenu.button', { target, opener, size:'row', label:`${label} 的操作` }) : null,
    }
  }
}

function pathOf(studio:Studio, item:Item) {
  if (!item.path && item.directory) return studio.catalog.find(w => w.id === item.id)?.root
  const ws = studio.workspace
  if (ws?.id !== item.id || !studio.project?.files.some(f => f.path === item.path && f.directory === item.directory)) return
  return ws.root.startsWith('/') ? `${ws.root}/${item.path}` : `${ws.root}\\${item.path.replaceAll('/', '\\')}`
}

async function external(scope:PanelScope, path:string, directory:boolean, signal:AbortSignal) {
  const actions:Action[] = []
  const files = openEntry(scope,false)?.inject?.()
  const { loadDesktop, openPath, report, hooks, applications } = files ?? {}
  const desktop = hooks && typeof hooks === 'object' && 'openInAppDesktop' in hooks && hooks.openInAppDesktop
  if (observable(desktop) && typeof loadDesktop === 'function' && typeof openPath === 'function' && typeof report === 'function') {
    if (desktop.getSnapshot() === null) await loadDesktop()
    if (desktop.getSnapshot() === true && !signal.aborted) {
      const open = async (op:'open'|'reveal', app?:string) => { report(await openPath(path, op, app)) }
      actions.push({ id:'reveal', label:revealLabel(), icon:{key:'open-in-app.reveal'}, run:() => open('reveal') })
      if (!directory) {
        let apps: unknown
        try { if (typeof applications === 'function') apps = await applications(path,signal) }
        catch { signal.throwIfAborted() }
        let preferred: Action | undefined
        const children:Action[] = []
        if (Array.isArray(apps)) for (const app of apps) {
          if (typeof app?.id !== 'string' || typeof app.name !== 'string') continue
          const action:Action = { id:app.id, label:app.name, icon:{key:'open-in-app.application',src:app.icon ?? undefined}, run:() => open('open',app.id) }
          if (app.default) preferred = action
          children.push(action)
        }
        actions.push(preferred ? { ...preferred, id:'open', label:`用 ${preferred.label} 打开` } :
          { id:'open', label:'使用默认应用打开', icon:{key:'open-in-app.application'}, run:() => open('open') })
        if (children.length) actions.push({ id:'apps', label:'打开方式', icon:{key:'open-in-app.application'}, children })
      }
    }
  }
  if (!directory) return actions
  const entry = openEntry(scope,true)
  const face = entry?.inject?.()
  const source = face?.hooks && typeof face.hooks === 'object' && 'openInAppApps' in face.hooks && face.hooks.openInAppApps
  const apps = observable(source) && source.getSnapshot()
  const { launch, report: announce, iconUrl } = face ?? {}
  if (entry?.locale && Array.isArray(apps) && typeof launch === 'function' && typeof announce === 'function') {
    const t = scope.locale.bind(entry.locale)
    const children = apps.filter((id):id is string => typeof id === 'string').map(id => ({
      id, label:t(`app.${id}`), icon:{key:'open-in-app.application',src:typeof iconUrl === 'function' ? iconUrl(id) : undefined},
      run:async () => { announce(await launch(id,path)) },
    }))
    if (children.length) actions.push({ id:'apps', label:'在应用中打开', icon:{key:'open-in-app.application'}, children })
  }
  return actions
}

const revealLabel = () => document.documentElement.dataset.platform === 'darwin' ? '在 Finder 中显示' : '在文件管理器中显示'

// Delegate to the native rc.4 file providers. They own permission checks, file addresses,
// reference formatting and draft focus. Resolve on selection, not on every local right-click.
function registerSessionActions(ctx: MenuScope, scope: SessionScope, studio: Studio) {
  const menus = ctx.contextMenus
  const current = () => scope.uiSession.adapter.current.getSnapshot().key
  const group = (id:string, order:number, chat:boolean) => scope.effect(() => {
    const lifetime = new AbortController()
    const off = menus.register({id, target:kind, order, resolve(item) {
      const path = pathOf(studio,item)
      if (!path || item.directory) return []
      const sessionId = current()
      const binding = sessionId && scope.sessions.binding(sessionId)
      const native = (action:string, label:string, key:string):Action => ({
        id:action, label, icon:{key}, disabled:!binding, failureLabel:chat ? '无法添加到当前对话' : '当前会话无法预览此文件',
        run:async () => {
          if (!sessionId || !binding) return
          const menu = menus.resolve({kind:'file',value:{sessionId,path}})
          try {
            await menu.ready
            if (lifetime.signal.aborted) return
            const target = menu.source.getSnapshot().find(a => a.id === action)
            if (!target || target.disabled || current() !== sessionId || scope.sessions.binding(sessionId) !== binding) {
              throw Error('当前会话的文件操作不可用')
            }
            scope.layout.selectPanel(null)
            menu.select(target.id)
          } finally { menu.dispose() }
        },
      })
      return chat ? [{...native('reference.file/addToChat','添加到对话','reference.addToChat'),separatorBefore:true}] : [
        native('open-in-app.file/sidebar','在侧边栏打开','open-in-app.sidebar'),
        native('open-in-app.file/float','在浮窗中打开','open-in-app.float'),
      ]
    }})
    return () => { lifetime.abort(); off() }
  }, `${plugin}: ${id}`)
  group('preview', 15, false)
  group('reference', 50, true)
}

export function registerFileMenus(ctx:MenuScope, scope:PanelScope, studio:Studio) {
  const menus = ctx.contextMenus
  ctx.inject(['uiSession','sessions','layout'], session => registerSessionActions(ctx,session,studio))
  const icons = {edit:ui.IconEditOutlineRegular, trash:ui.IconTrashOutlineRegular, add:ui.IconPlusOutlineRegular,
    folder:ui.IconFolderOpenOutlineRegular, debug:ui.IconTerminalOutlineRegular, copy:ui.IconCopyOutlineRegular}
  for (const [key,Icon] of Object.entries(icons)) {
    scope.slots.inject('contextMenu.icon', () => scope.slots.register({name:'contextMenu.icon',key:`${kind}.${key}`},
      () => React.createElement(Icon)))
  }
  ctx.effect(() => menus.register({ id:'local', target:kind, order:10, resolve(item) {
    const {id, path, directory} = item
    const ws = studio.catalog.find(w => w.id === id)
    if (!ws || !pathOf(studio,item)) return []
    if (!path) return [
      { id:'manage', label:'编辑工作区', icon:{key:`${kind}.edit`}, run:() => studio.settings(id) },
      { id:'debug', label:'查看工作区日志', icon:{key:`${kind}.debug`}, run:() => studio.showDebug(id) },
      { id:'switch', label:ws.enabled ? '关闭工作区' : '开启工作区', disabled:studio.switching.has(id), run:() => studio.toggleWorkspace(id,!ws.enabled) },
    ]
    const project = studio.project
    if (!project) return []
    const actions: Action[] = [{ id:'open', label:directory ? project.closed.has(path) ? '展开文件夹' : '折叠文件夹' : '在编辑器中打开',
      icon:{key:directory ? 'open-in-app.reveal' : `${kind}.edit`},
      run:() => { if (studio.project === project) studio.activate(path,directory) } }]
    if (!directory && isEntry(path)) {
      const hook = ws.hooks.find(h => h.entry === path)
      actions.push({id:'hook', label:hook ? '编辑 Hook' : '添加 Hook',
        icon:{key:'reference.addToChat'}, run:() => studio.settings(id,path) })
      if (hook) actions.push({id:'debug',label:'查看 Hook 日志',icon:{key:`${kind}.debug`},run:() => studio.showDebug(id,hook.id)})
    }
    return actions
  } }), `${plugin}: file menu`)
  ctx.effect(() => menus.register({id:'manage-files',target:kind,order:12,resolve(item) {
    if (!pathOf(studio,item)) return []
    const {clipboard:clip,managing} = studio
    const folder = item.directory ? item.path : parentOf(item.path)
    const invalid = clip && clip.id === item.id && ((clip.directory && under(folder,clip.path)) ||
      (clip.kind === 'move' && parentOf(clip.path) === folder))
    const actions:Action[] = [
      {id:'new',label:'新建文件',icon:{key:`${kind}.add`},separatorBefore:true,disabled:managing,run:() => studio.promptFile(item,'file')},
      {id:'mkdir',label:'新建文件夹',icon:{key:`${kind}.folder`},disabled:managing,run:() => studio.promptFile(item,'folder')},
    ]
    if (item.path) actions.push(
      {id:'cut',label:'剪切',separatorBefore:true,disabled:managing,run:() => studio.clip(item,'move')},
      {id:'copy',label:'复制',icon:{key:`${kind}.copy`},disabled:managing,run:() => studio.clip(item,'copy')},
    )
    actions.push({id:'paste',label:'粘贴',disabled:managing || !clip || invalid,run:() => studio.paste(item)})
    if (item.path) actions.push({id:'delete',label:'删除',danger:true,disabled:managing,icon:{key:`${kind}.trash`},run:() => studio.promptFile(item,'delete')})
    return actions
  }}), `${plugin}: manage files`)
  ctx.effect(() => menus.register({ id:'external', target:kind, order:20, resolve(item,signal) {
    const absolute = pathOf(studio,item)
    return absolute ? external(scope,absolute,item.directory,signal) : []
  } }), `${plugin}: open in app`)
  ctx.effect(() => menus.register({ id:'clipboard', target:kind, order:25, resolve(item) {
    const absolute = pathOf(studio,item)
    if (!absolute) return []
    const {id,path,directory} = item
    const copy = (id:string,label:string,text:string):Action => ({ id,label,icon:{key:'file-actions.copy'},run:async () => {
      const ok = await ui.writeClipboard(text)
      menus.notify(ok ? '已复制' : '复制失败',ok)
    } })
    const actions:Action[] = [{...copy('path',directory ? '复制文件夹路径' : '复制绝对路径',absolute),separatorBefore:true}]
    if (path) actions.push(copy('relative','复制相对路径',path))
    const name = path ? path.split('/').at(-1) : studio.catalog.find(w => w.id === id)?.name
    if (name) actions.push(copy('name','复制名称',name))
    return actions
  } }), `${plugin}: clipboard`)
  ctx.inject(['fileActions'], files => files.effect(() => menus.register({ id:'export', target:kind, order:30, resolve(item) {
    if (item.directory || !pathOf(studio,item)) return []
    const {id,path} = item
    const save = async (mode:'download'|'saveAs') => {
      const result = await files.fileActions.save({ url:'', name:path.split('/').at(-1)!, read:async signal => {
        const data = await call({op:'read',id,path},file,signal)
        return new Blob([data.text], {type:'application/octet-stream'})
      } },mode)
      if (result.status === 'cancelled') return
      if (result.status === 'requested') return menus.notify('已开始下载',true)
      const {openPath,report} = openEntry(scope,false)?.inject?.() ?? {}
      menus.notify('文件已保存',true,typeof openPath === 'function' && typeof report === 'function' ? {
        label:revealLabel(), failureLabel:'无法显示文件位置', run:async () => { report(await openPath(result.path,'reveal')) },
      } : undefined)
    }
    const items:Action[] = [{id:'download', label:'下载', separatorBefore:true, icon:{key:'file-actions.download'}, run:() => save('download')}]
    if (files.fileActions.canSaveAs) items.push({id:'save', label:'另存为…', icon:{key:'file-actions.save'}, run:() => save('saveAs')})
    return items
  } }), `${plugin}: file export`))
}
