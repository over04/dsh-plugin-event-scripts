import { file, isEntry, plugin } from '../../shared/protocol.js'
import { parentOf, under } from '../../shared/path.js'
import { call, type PanelScope } from '../platform/host.js'
import { React, openEntry, ui } from '../platform/native.js'
import type { Studio } from '../state/studio.js'
import { kind, pathOf } from './types.js'
import type { Action, MenuScope } from '../platform/menus.js'
import { external, revealLabel } from './external.js'
import { registerSessionActions } from './session.js'

export function registerFileMenus(ctx:MenuScope, scope:PanelScope, studio:Studio) {
  const menus = ctx.contextMenus
  ctx.inject(['uiSession','sessions','layout','conversation'], session => registerSessionActions(ctx,session,studio))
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
      { id:'open-dsh', label:'在 DSH 中打开', icon:{key:`${kind}.folder`}, disabled:!studio.openDirectory||studio.opening, run:()=>studio.openInDSH(id) },
      { id:'manage', label:'编辑工作区', icon:{key:`${kind}.edit`}, run:() => studio.settings(id) },
      { id:'debug', label:'查看工作区日志', icon:{key:`${kind}.debug`}, run:() => studio.showDebug(id) },
      {id:'verify',label:'检查工作区',run:()=>studio.openTool('检查',id)},
      {id:'copy-workspace',label:'复制工作区',run:()=>studio.openTool('管理',id,'复制')},
      {id:'export-workspace',label:'导出工作区',run:()=>studio.openTool('管理',id,'导出')},
      {id:'history',label:'历史版本',run:()=>studio.openTool('历史',id)},
      {id:'trash-workspace',label:'删除工作区',danger:true,icon:{key:`${kind}.trash`},run:()=>studio.openTool('管理',id,'删除')},
      { id:'switch', label:ws.enabled ? '关闭工作区' : '开启工作区', disabled:studio.switching.has(id), run:() => studio.toggleWorkspace(id,!ws.enabled) },
    ]
    const project = studio.project
    if (!project) return []
    const actions: Action[] = [{ id:'open', label:directory ? project.closed.has(path) ? '展开文件夹' : '折叠文件夹' : '在编辑器中打开',
      icon:{key:directory ? 'open-in-app.reveal' : `${kind}.edit`},
      run:() => { if (studio.project === project) studio.tabs.activate(path,directory) } }]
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
    const {clipboard:clip,managing} = studio.files
    const folder = item.directory ? item.path : parentOf(item.path)
    const invalid = clip && clip.id === item.id && ((clip.directory && under(folder,clip.path)) ||
      (clip.kind === 'move' && parentOf(clip.path) === folder))
    const actions:Action[] = [
      {id:'new',label:'新建文件',icon:{key:`${kind}.add`},separatorBefore:true,disabled:managing,run:() => studio.files.promptFile(item,'file')},
      {id:'mkdir',label:'新建文件夹',icon:{key:`${kind}.folder`},disabled:managing,run:() => studio.files.promptFile(item,'folder')},
    ]
    if (item.path) actions.push(
      {id:'cut',label:'剪切',separatorBefore:true,disabled:managing,run:() => studio.files.clip(item,'move')},
      {id:'copy',label:'复制',icon:{key:`${kind}.copy`},disabled:managing,run:() => studio.files.clip(item,'copy')},
    )
    actions.push({id:'paste',label:'粘贴',disabled:managing || !clip || invalid,run:() => studio.files.paste(item)})
    if (item.path) actions.push({id:'delete',label:'删除',danger:true,disabled:managing,icon:{key:`${kind}.trash`},run:() => studio.files.promptFile(item,'delete')})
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
