import { problem, type Change, type Workspace } from '../../shared/protocol.js'
import { React, ui } from '../platform/native.js'
import type { Studio } from '../state/studio.js'
import { Dialog, Actions } from './frame.js'
import { WorkspaceInfo } from './workspace-info.js'
import { HookList, type View } from './hook-list.js'
import { HookForm } from './hook-form.js'

export function WorkspaceDialog({studio,ws}: {studio:Studio; ws?:Workspace}) {
  const path = studio.hookEntry
  const [view,setView] = React.useState<View>(() => path ? {kind:'hook',path,hook:ws?.hooks.find(h => h.entry === path)} : {kind:'workspace'})
  const [name,setName] = React.useState('')
  const [error,report] = React.useState('')
  const [saving,setSaving] = React.useState(false)
  const busy = saving || !!(ws && studio.switching.has(ws.id))
  const main = view.kind === 'workspace'
  const title = main ? ws ? '编辑工作区' : '新建工作区' : view.kind === 'unlink' ? '移除绑定' : view.hook ? '编辑 Hook' : '添加 Hook'
  function edit(next:View) {
    if (!busy) { report(''); setView(next) }
  }
  function close() { if (!busy) studio.settings() }
  const back = !main && !path ? () => edit({kind:'workspace'}) : undefined
  async function change(action:Change) {
    if (busy) return false
    setSaving(true); report('')
    try {
      await studio.change(action)
      if (action.op === 'edit' || action.op === 'unlink') {
        if (path) close(); else setView({kind:'workspace'})
      }
      return true
    } catch (error) { report(problem(error)); return false }
    finally { setSaving(false) }
  }
  return <Dialog key={view.kind} title={title} busy={busy} wide={main && !!ws} close={close} back={back} error={error}>
    {main && !ws && <form className="es-fields" onSubmit={e => {
      e.preventDefault(); if (name.trim()) void change({op:'create',name})
    }}>
      <label>工作区名称<ui.Input data-modal-autofocus value={name} maxLength={80} placeholder="例如：日常助手" onChange={e => setName(e.target.value)}/></label>
      <Actions busy={busy} disabled={!name.trim()} cancel={close} submit="创建"/>
    </form>}
    {main && ws && <>
      <WorkspaceInfo ws={ws} studio={studio} busy={busy} change={change}/>
      <HookList ws={ws} busy={busy} change={change} edit={edit} debug={id => {close(); studio.showDebug(ws.id,id)}} open={entry => {
        close(); studio.choose(ws.id); void studio.tabs.open(entry)
      }}/>
    </>}
    {view.kind === 'hook' && ws && <HookForm ws={ws} hook={view.hook} path={path} busy={busy} change={change} cancel={back ?? close}/>}
    {view.kind === 'unlink' && ws && <form className="es-fields" onSubmit={e => {
      e.preventDefault(); void change({op:'unlink',id:ws.id,hookId:view.hook.id})
    }}>
      <div>移除「{view.hook.name}」的绑定？脚本文件将保留。</div>
      <Actions busy={busy} cancel={back ?? close} submit="移除绑定"/>
    </form>}
  </Dialog>
}
