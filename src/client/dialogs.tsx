import { entryFor, events, filename, problem, type Change, type Hook, type Workspace } from '../shared/protocol.js'
import { React, Picker, Search, ui } from './native.js'
import type { Studio } from './studio.js'

const choices = Object.entries(events).map(([id, event]) => ({id, label:`${event.label} · ${id}`}))
const statuses = [{id:'all',label:'全部状态'}, {id:'on',label:'已启用'}, {id:'off',label:'已停用'}]
type View = { kind:'workspace' } | { kind:'hook'; hook?: Hook } | { kind:'unlink'; hook: Hook }

function HookList({ ws, busy, change, edit, open }: {
  ws: Workspace; busy: boolean; change(action: Change): void; edit(view: View): void; open(path: string): void
}) {
  const [query, search] = React.useState('')
  const [status, setStatus] = React.useState('all')
  const [event, setEvent] = React.useState('all')
  const filtered = ws.hooks.filter(h => (event === 'all' || event === h.event) &&
    (status === 'all' || (status === 'on') === h.enabled) &&
    `${h.name} ${h.event} ${events[h.event].label} ${h.entry}`.toLowerCase().includes(query.trim().toLowerCase()))
  return <div className="es-hooks">
    <div className="es-row"><strong>Hooks</strong><span className="es-count">{ws.hooks.length}</span>
      <ui.Button variant="ghost" className="es-add" size="sm" icon={<ui.IconPlusOutlineRegular size={15}/>} disabled={busy}
        onClick={() => edit({kind:'hook'})}>添加 Hook</ui.Button></div>
    {ws.hooks.length > 0 && <div className="es-filter">
      <Search label="搜索 Hook" value={query} onChange={search}/>
      <Picker label="筛选事件" value={event} options={[{id:'all', label:'全部事件'}, ...choices.map(o=>({...o,label:o.label.split(' · ')[0]}))]} onChoose={setEvent}/>
      <Picker label="筛选状态" value={status} options={statuses} onChoose={setStatus}/>
    </div>}
    <div className="es-hook-list">{filtered.map(h => <div className="es-row es-hook" key={h.id}>
      <button type="button" className="es-hook-title" onClick={() => open(h.entry)} title={`打开 ${h.entry}`}>
        <strong>{h.name}</strong><span>{events[h.event].label} · {h.event}</span><code>{h.entry}</code>
      </button>
      <ui.Switch checked={h.enabled} disabled={busy} label={`启用 ${h.name}`} onChange={enabled => change({op:'enable', id:ws.id, hookId:h.id, enabled})}/>
      <Picker more label={`${h.name} 的操作`} options={[{id:'edit',label:'编辑 Hook'}, {id:'unlink',label:'移除绑定',danger:true}]}
        onChoose={op => edit({kind:op === 'edit' ? 'hook' : 'unlink', hook:h})}/>
    </div>)}</div>
    {!filtered.length && <div className="es-muted">{ws.hooks.length ? '没有符合筛选条件的 Hook' : '暂无 Hook。添加时自动创建入口文件。'}</div>}
  </div>
}

function WorkspaceDialog({ studio, ws, close }: {studio: Studio; ws?: Workspace; close(): void}) {
  const [name, setName] = React.useState(ws?.name ?? '')
  const [mode, setMode] = React.useState<View>({kind:'workspace'})
  const [hookName, setHookName] = React.useState('')
  const [event, setEvent] = React.useState<Hook['event']>('input.enter')
  const [stem, setStem] = React.useState('')
  const [error, report] = React.useState('')
  const [busy, setBusy] = React.useState(false)
  const editing = mode.kind === 'workspace'
  const existing = !editing && mode.hook
  const file = filename.safeParse(stem)
  const title = editing ? ws ? '编辑工作区' : '新建工作区' : mode.kind === 'unlink' ? '移除绑定' : existing ? '编辑 Hook' : '添加 Hook'
  function edit(next: View) {
    if (busy) return
    report('')
    if (next.kind === 'hook') {
      setHookName(next.hook?.name ?? '')
      setEvent(next.hook?.event ?? 'input.enter')
      setStem('')
    }
    setMode(next)
  }
  function cancel() { if (!busy) editing ? close() : edit({kind:'workspace'}) }
  async function execute(task: () => Promise<void>) {
    if (busy) return
    setBusy(true); report('')
    try { await task() } catch (error) { report(problem(error)) }
    finally { setBusy(false) }
  }
  const rename = async () => {
    if (ws && ws.name !== name.trim()) await studio.change({ op:'rename', id:ws.id, name })
  }
  const save = () => execute(async () => {
    if (mode.kind === 'workspace') {
      if (ws) await rename()
      else await studio.change({op:'create', name})
      close()
    } else if (ws) {
      if (mode.kind === 'unlink') await studio.change({op:'unlink', id:ws.id, hookId:mode.hook.id})
      else if (mode.hook) await studio.change({op:'edit', id:ws.id, hookId:mode.hook.id, name:hookName, event})
      else {
        if (!file.success) throw Error('文件名无效')
        await rename()
        await studio.change({op:'add', id:ws.id, name:hookName, event, filename:file.data})
      }
      setMode({kind:'workspace'})
    }
  })
  const disabled = busy || (editing && !name.trim()) || (mode.kind === 'hook' && (!hookName.trim() || (!existing && !file.success)))
  const action = mode.kind === 'unlink' ? '移除绑定' : existing || (editing && ws) ? '保存' : '创建'
  const form = 'es-dialog-form'
  return <ui.Modal open className={`es-modal${editing && ws ? ' es-wide' : ''}`} title={title} closeLabel="关闭" onClose={cancel}
    tone={mode.kind === 'unlink' ? 'warning' : undefined}
    footer={<><ui.Button variant="outline" onClick={cancel} disabled={busy}>{editing && ws ? '关闭' : '取消'}</ui.Button>
      <ui.Button variant="primary" type="submit" form={form} disabled={disabled}>{busy ? '处理中…' : action}</ui.Button></>}>
    <form className="es-fields" id={form} onSubmit={e => { e.preventDefault(); if (!disabled) void save() }}>
      {editing && <label>工作区名称<ui.Input autoFocus={!ws} value={name} maxLength={80} placeholder="例如：日常助手" onChange={e => setName(e.target.value)}/></label>}
      {editing && !ws && <span className="es-muted">自动创建 TypeScript 项目、类型声明和 src/hooks 目录。</span>}
      {mode.kind === 'hook' && <>
        <label>Hook 名称<ui.Input autoFocus maxLength={80} value={hookName} placeholder="例如：自动整理输入" onChange={e => setHookName(e.target.value)}/></label>
        <div className="es-event">监听事件<Picker label="监听事件" wide filter options={choices} value={event}
          onChoose={id => { if (id === 'input.enter' || id === 'prompt.beforeSend' || id === 'prompt.afterSend') setEvent(id) }}/></div>
        {existing ? <span className="es-muted">{existing.entry}{existing.event !== event && ' · 文件中的 Handler 类型须与新事件匹配。'}</span> :
          <label>文件名<div className="es-filename"><ui.Input value={stem} maxLength={83} spellCheck={false} placeholder="clean-input" onChange={e => setStem(e.target.value)}/>
            {!/\.ts$/i.test(stem) && <span>.ts</span>}</div>
            <code className="es-muted">{file.success ? entryFor(file.data) : stem ? file.error.issues[0]?.message : 'src/hooks/….ts'}</code>
          </label>}
      </>}
      {mode.kind === 'unlink' && <span>移除绑定后，「{mode.hook.name}」停止监听，文件 {mode.hook.entry} 保留。</span>}
    </form>
    {editing && ws && <HookList ws={ws} busy={busy} change={action => void execute(() => studio.change(action))} edit={edit}
      open={path => void execute(async () => { await rename(); close(); studio.choose(ws.id); await studio.open(path) })}/>}
    {error && <div className="es-error" role="alert">{error}</div>}
  </ui.Modal>
}

export function Dialogs({studio}: {studio: Studio}) {
  if (studio.discard) {
    const tab = studio.discard
    const cancel = () => { studio.discard = undefined; studio.publish() }
    return <ui.Modal open title="文件有未保存的改动" closeLabel="关闭" tone="warning" onClose={cancel}
      footer={<><ui.Button variant="outline" onClick={cancel}>继续编辑</ui.Button>
        <ui.Button variant="primary" onClick={() => studio.close(tab, true)}>放弃改动</ui.Button></>}>
      放弃改动后，{tab.path} 将关闭，未保存的内容将丢失。
    </ui.Modal>
  }
  if (!studio.edit) return null
  return <WorkspaceDialog key={studio.edit} studio={studio} ws={studio.catalog.find(w => w.id === studio.edit)}
    close={() => { studio.edit = undefined; studio.publish() }}/>
}
