import { type Change, type Workspace } from '../../shared/protocol.js'
import { React, ui } from '../platform/native.js'
import type { Studio } from '../state/studio.js'

export function WorkspaceSwitch({studio, ws, disabled}: {studio: Studio; ws: Workspace; disabled?: boolean}) {
  const busy = studio.switching.has(ws.id)
  return <ui.Switch checked={ws.enabled} disabled={disabled || busy} label={`启用工作区 ${ws.name}`}
    title={busy ? '正在切换…' : ws.enabled ? '关闭工作区' : '开启工作区'} onChange={enabled => void studio.toggleWorkspace(ws.id,enabled)}/>
}


export function WorkspaceInfo({ws,studio,busy,change}: {ws:Workspace; studio:Studio; busy:boolean; change(action:Change):Promise<boolean>}) {
  const [draft,setDraft] = React.useState<string>()
  const input = React.useRef<HTMLInputElement>(null)
  const editing = draft !== undefined
  React.useEffect(() => { if (editing) input.current?.select() },[editing])
  const switching = studio.switching.has(ws.id)
  return <div className="es-identity es-row">
    <span className="es-avatar" data-enabled={ws.enabled}><ui.IconCodeOutlineRegular size={21}/></span>
    {editing ? <form className="es-row es-rename" onSubmit={async e => {
      e.preventDefault()
      if (busy || !draft.trim()) return
      if (draft.trim() === ws.name || await change({op:'rename',id:ws.id,name:draft})) setDraft(undefined)
    }}>
      <ui.Input ref={input} aria-label="工作区名称" value={draft} maxLength={80} disabled={busy} onChange={e => setDraft(e.target.value)}
        onKeyDown={e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setDraft(undefined) } }}/>
      <ui.Button type="button" size="sm" className="es-icon" variant="ghost" aria-label="取消重命名" disabled={busy} onClick={() => setDraft(undefined)}>
        <ui.IconCloseOutlineRegular size={15}/></ui.Button>
      <ui.Button type="submit" size="sm" className="es-icon es-confirm" variant="ghost" aria-label="保存工作区名称" disabled={busy || !draft.trim()}>
        <ui.IconCheckOutlineRegular size={16}/></ui.Button>
    </form> : <>
      <button type="button" className="es-name" title={ws.name} aria-label="重命名工作区" disabled={busy} onClick={() => setDraft(ws.name)}>
        <strong>{ws.name}</strong><ui.IconEditOutlineRegular size={14}/></button>
      <span className="es-workspace-state" role="status">{switching ? '切换中…' : ws.enabled ? '已开启' : '已关闭'}</span>
      <WorkspaceSwitch studio={studio} ws={ws} disabled={busy}/>
    </>}
  </div>
}
