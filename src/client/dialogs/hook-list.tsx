import { events, type Change, type Hook, type Workspace } from '../../shared/protocol.js'
import { React, Picker, Search, ui } from '../platform/native.js'

const statuses = [{id:'all',label:'全部状态'}, {id:'on',label:'已启用'}, {id:'off',label:'已停用'}]
export type View = { kind:'workspace' } | { kind:'hook'; hook?: Hook; path?:string } | { kind:'unlink'; hook: Hook }

export function HookList({ ws, busy, change, edit, open, debug }: {
  ws: Workspace; busy: boolean; change(action: Change): void; edit(view: View): void; open(path: string): void
  debug(id:string):void
}) {
  const [query, search] = React.useState('')
  const [status, setStatus] = React.useState('all')
  const [event, setEvent] = React.useState('all')
  const [filters, show] = React.useState(false)
  const any = ws.hooks.length > 0
  const filtered = ws.hooks.filter(h => (event === 'all' || event === h.event) &&
    (status === 'all' || (status === 'on') === h.enabled) &&
    `${h.name} ${h.event} ${events[h.event].label} ${h.entry}`.toLowerCase().includes(query.trim().toLowerCase()))
  const add = () => edit({kind:'hook'})
  return <div className="es-hooks">
    <div className="es-row es-hooks-head"><strong>Hooks</strong><span className="es-count">{ws.hooks.length}</span>
      {any && <>
        <ui.Button variant="ghost" size="sm" className="es-icon" aria-label="搜索和筛选 Hook" title="搜索和筛选" aria-expanded={filters}
          onClick={() => { show(!filters); search(''); setStatus('all'); setEvent('all') }}><ui.IconSearchOutlineRegular size={16}/></ui.Button>
        <ui.Button variant="outline" size="sm" icon={<ui.IconPlusOutlineRegular size={14}/>} disabled={busy} onClick={add}>添加 Hook</ui.Button>
      </>}
    </div>
    {!any && <button className="es-first-hook" type="button" disabled={busy} onClick={add}><ui.IconPlusOutlineRegular size={17}/>添加 Hook</button>}
    {any && filters && <div className="es-filter">
      <Search label="搜索 Hook" value={query} onChange={search}/>
      <Picker label="筛选事件" value={event} options={[{id:'all',label:'全部事件'}, ...Object.entries(events).map(([id,e]) => ({id,label:e.label}))]} onChoose={setEvent}/>
      <Picker label="筛选状态" value={status} options={statuses} onChoose={setStatus}/>
    </div>}
    {any && <div className="es-hook-list">{filtered.map(h => <div className="es-hook" key={h.id}>
      <div className="es-row">
        <button type="button" className="es-hook-title" disabled={busy} onClick={() => open(h.entry)} title={`打开 ${h.entry}`}>
          <span className="es-row"><strong>{h.name}</strong><span className="es-event-tag" title={h.event}>{events[h.event].label}</span></span>
          <span className="es-hook-path">{h.entry}</span>
        </button>
        <ui.Switch checked={h.enabled} disabled={busy} label={`启用 ${h.name}`} title={h.error ? '重新编译并启用' : h.enabled ? '停用 Hook' : '启用 Hook'}
          onChange={enabled => change({op:'enable', id:ws.id, hookId:h.id, enabled})}/>
        <Picker more label={`${h.name} 的操作`} options={[{id:'edit',label:'编辑 Hook'}, {id:'debug',label:'查看 Hook 日志'}, {id:'unlink',label:'移除绑定',danger:true}]}
          onChoose={op => op === 'debug' ? debug(h.id) : edit({kind:op === 'edit' ? 'hook' : 'unlink', hook:h})}/>
      </div>
      {h.error && <div className="es-issue"><ui.IconWarningTriangleOutlineRegular size={14}/><span>{h.error}</span></div>}
    </div>)}
      {!filtered.length && <div className="es-note">没有匹配的 Hook</div>}
    </div>}
  </div>
}
