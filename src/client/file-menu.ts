import type { HTMLAttributes, ReactNode } from 'react'
import { file, plugin } from '../shared/protocol.js'
import { call, type PanelScope, type Scope } from './host.js'
import { React, observable, openEntry, ui } from './native.js'
import type { Studio } from './studio.js'

// A script project isn't a conversation workspace. Its menu targets never use the selected session.
const kind = `${plugin}.file`
interface Item { id: string; path: string; directory: boolean }
interface Target { kind: string; value: Item }
interface Action {
  id: string; label: string; icon?: { key: string; src?: string }; separatorBefore?: boolean
  run?: () => void | Promise<void>; children?: Action[]; failureLabel?: string
}
export interface MenuProps {
  useContextMenu?: () => { getTriggerProps(target: Target, attributes: {tabIndex: number}, opener: string): HTMLAttributes<HTMLElement> }
  renderFactorySlot(name: 'contextMenu.button', props: {target: Target; label: string; size:'row'; opener:string}): ReactNode
}
interface FileActions {
  canSaveAs: boolean
  save(source: {url:string; name:string; read(signal: AbortSignal): Promise<Blob>}, mode:'download'|'saveAs'): Promise<{status:'requested'|'saved'|'cancelled'}>
}
export interface MenuScope extends Scope {
  contextMenus: {
    notify(text:string, success?:boolean): void
    register(options:{ id:string; target:string; order:number; resolve(item:Item, signal:AbortSignal): Action[] | Promise<Action[]> }): () => void
  }
  inject(keys:['fileActions'], ready:(scope:Scope & {fileActions: FileActions}) => void): void
}

export function useFileRows({ useContextMenu, renderFactorySlot }: MenuProps) {
  const bindings = useContextMenu?.()
  const prefix = React.useId()
  return (value:Item) => {
    const target = { kind, value }
    const opener = `${prefix}:${value.id}:${value.path}`
    return {
      trigger:bindings?.getTriggerProps(target, {tabIndex:-1}, opener),
      more:bindings && renderFactorySlot('contextMenu.button', { target, opener, size:'row', label:`${value.path} 的操作` }),
    }
  }
}

function pathOf(studio:Studio, item:Item) {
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
      actions.push({ id:'reveal', label:'在文件管理器中显示', icon:{key:'open-in-app.reveal'}, run:() => open('reveal') })
      if (!directory) {
        const apps:unknown = typeof applications === 'function' ? await applications(path,signal) : null
        const children:Action[] = []
        if (Array.isArray(apps)) for (const app of apps) {
          if (typeof app?.id !== 'string' || typeof app.name !== 'string') continue
          children.push({ id:app.id, label:app.name, icon:{key:'open-in-app.application',src:app.icon ?? undefined}, run:() => open('open',app.id) })
        }
        actions.push(children.length ? { id:'apps', label:'打开方式', children } : { id:'open', label:'用默认应用打开', run:() => open('open') })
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
    if (children.length) actions.push({ id:'apps', label:'在应用中打开', children })
  }
  return actions
}

export function registerFileMenus(ctx:MenuScope, scope:PanelScope, studio:Studio) {
  const menus = ctx.contextMenus
  ctx.effect(() => menus.register({ id:'local', target:kind, order:10, resolve(item) {
    const absolute = pathOf(studio,item)
    const project = studio.project
    if (!absolute || !project) return []
    const {path,directory} = item
    const copy = (id:string,label:string,text:string):Action => ({ id,label,icon:{key:'file-actions.copy'},run:async () => {
      const ok = await ui.writeClipboard(text)
      menus.notify(ok ? '已复制' : '复制失败',ok)
    } })
    return [
      { id:'open', label:directory ? project.closed.has(path) ? '展开文件夹' : '折叠文件夹' : '在编辑器中打开',
        run:() => { if (studio.project === project) studio.activate(path,directory) } },
      copy('path','复制绝对路径',absolute), copy('relative','复制相对路径',path), copy('name','复制名称',path.split('/').at(-1)!),
    ]
  } }), `${plugin}: file menu`)
  ctx.effect(() => menus.register({ id:'external', target:kind, order:20, resolve(item,signal) {
    const absolute = pathOf(studio,item)
    return absolute ? external(scope,absolute,item.directory,signal) : []
  } }), `${plugin}: open in app`)
  ctx.inject(['fileActions'], files => files.effect(() => menus.register({ id:'export', target:kind, order:30, resolve(item) {
    if (item.directory || !pathOf(studio,item)) return []
    const {id,path} = item
    const save = async (mode:'download'|'saveAs') => {
      const result = await files.fileActions.save({ url:'', name:path.split('/').at(-1)!, read:async signal => {
        const data = await call({op:'read',id,path},file,signal)
        return new Blob([data.text], {type:'application/octet-stream'})
      } },mode)
      if (result.status !== 'cancelled') menus.notify(result.status === 'requested' ? '已开始下载' : '文件已保存',true)
    }
    const items:Action[] = [{id:'download', label:'下载', separatorBefore:true, icon:{key:'file-actions.download'}, run:() => save('download')}]
    if (files.fileActions.canSaveAs) items.push({id:'save', label:'另存为…', icon:{key:'file-actions.save'}, run:() => save('saveAs')})
    return items
  } }), `${plugin}: file export`))
}
