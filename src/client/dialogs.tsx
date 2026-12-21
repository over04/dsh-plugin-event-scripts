import type { ReactNode } from 'react'
import { events, filename, isEntry, problem, tree, type Change, type Hook, type Workspace } from '../shared/protocol.js'
import { call } from './host.js'
import { React, Picker, Search, ui } from './native.js'
import type { FilePrompt, Studio } from './studio.js'
import { under } from '../shared/path.js'

const choices = Object.entries(events).map(([id, event]) => ({id, label:`${event.label} · ${id}`}))
const statuses = [{id:'all',label:'全部状态'}, {id:'on',label:'已启用'}, {id:'off',label:'已停用'}]
type View = { kind:'workspace' } | { kind:'hook'; hook?: Hook; path?:string } | { kind:'unlink'; hook: Hook }
type Mode = 'create' | 'select'
const modes = [{value:'create', label:'创建文件'}, {value:'select', label:'选择文件'}] as const
const stemOf = (path: string) => path.split('/').at(-1)?.replace(/\.m?ts$/, '').slice(0,80) ?? ''

export function WorkspaceSwitch({studio, ws, disabled}: {studio: Studio; ws: Workspace; disabled?: boolean}) {
  const busy = studio.switching.has(ws.id)
  return <ui.Switch checked={ws.enabled} disabled={disabled || busy} label={`启用工作区 ${ws.name}`}
    title={busy ? '正在切换…' : ws.enabled ? '关闭工作区' : '开启工作区'} onChange={enabled => void studio.toggleWorkspace(ws.id,enabled)}/>
}

function Dialog({ title, close, children, wide, busy, error, back }: {
  title:string; close():void; children:ReactNode; wide?:boolean; busy:boolean; error:string; back?:() => void
}) {
  return <ui.Modal open headless title={title} className={`es-modal es-dialog${wide ? ' es-wide' : ''}`} onClose={back ?? close}>
    <div className="es-dialog-head es-row">
      {back && <ui.Button type="button" className="es-icon" size="sm" variant="ghost" aria-label="返回工作区" disabled={busy} onClick={back}>
        <ui.IconChevronLeftOutlineRegular size={17}/></ui.Button>}
      <h2>{title}</h2>
      <ui.Button type="button" className="es-icon" size="sm" variant="ghost" aria-label="关闭" disabled={busy} onClick={close}>
        <ui.IconCloseOutlineRegular size={15}/></ui.Button>
    </div>
    <div className="es-dialog-body" aria-busy={busy}>
      {children}
      {error && <div className="es-error" role="alert">{error}</div>}
    </div>
  </ui.Modal>
}

function Actions({cancel,submit,disabled,busy}: {cancel():void; submit:string; disabled?:boolean; busy:boolean}) {
  return <div className="es-dialog-actions es-row">
    <ui.Button type="button" variant="ghost" disabled={busy} onClick={cancel}>取消</ui.Button>
    <ui.Button type="submit" variant="primary" disabled={busy || disabled}>{busy ? '处理中…' : submit}</ui.Button>
  </div>
}

function WorkspaceInfo({ws,studio,busy,change}: {ws:Workspace; studio:Studio; busy:boolean; change(action:Change):Promise<boolean>}) {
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

function HookList({ ws, busy, change, edit, open, debug }: {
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

function FileChoice({paths, selected, choose}: {paths:string[]; selected:string; choose(path:string):void}) {
  const [query,search] = React.useState('')
  const filtered = paths.filter(path => path.toLowerCase().includes(query.trim().toLowerCase()))
  return <div className="es-options">
    {paths.length > 0 && <Search label="搜索脚本" value={query} onChange={search}/>}
    <div className="es-file-choices" role="group" aria-label="可用脚本">
      {filtered.map(path => <button type="button" key={path} className="es-choice" aria-pressed={path === selected} title={path} onClick={() => choose(path)}>
        <ui.FileTypeIcon path={path} size={16}/><span>{path}</span>
        {path === selected && <ui.IconCheckOutlineRegular size={15}/>}
      </button>)}
      {!filtered.length && <div className="es-note">{paths.length ? '没有匹配的脚本' : '没有未绑定的 TypeScript 文件'}</div>}
    </div>
  </div>
}

function HookForm({ws, hook, path, busy, change, cancel}: {
  ws:Workspace; hook?:Hook; path?:string; busy:boolean; change(action:Change):void; cancel():void
}) {
  const id = React.useId()
  const [name,setName] = React.useState(hook?.name)
  const [event,setEvent] = React.useState<Hook['event']>(hook?.event ?? 'input.enter')
  const [mode,setMode] = React.useState<Mode>(path ? 'select' : 'create')
  const [stem,setStem] = React.useState<string>()
  const [selected,select] = React.useState(path ?? '')
  const [files,setFiles] = React.useState<string[]>()
  const [loadError,setLoadError] = React.useState('')
  React.useEffect(() => {
    if (hook) return
    const controller = new AbortController()
    void call({op:'tree', id:ws.id},tree,controller.signal).then(items => {
      setFiles(items.filter(f => !f.directory && isEntry(f.path)).map(f => f.path))
    }).catch(error => { if (!controller.signal.aborted) setLoadError(problem(error)) })
    return () => controller.abort()
  },[ws.id, hook])
  const used = new Set(ws.hooks.map(h => h.entry))
  const available = files?.filter(p => !used.has(p)) ?? []
  const creating = mode === 'create'
  const title = name ?? (creating ? '' : stemOf(selected))
  const value = stem ?? title.trim().replace(/[^\p{L}\p{N}_-]+/gu, '-').replace(/^-+|-+$/g,'')
  const file = filename.safeParse(value)
  const conflict = file.success && files?.includes(`src/hooks/${file.data}.ts`)
  const issue = !file.success && value ? file.error.issues[0]?.message : conflict ? '文件已存在' : ''
  const disabled = !title.trim() || (!hook && (creating ? !file.success || !!conflict : !available.includes(selected)))
  return <form className="es-fields" onSubmit={e => {
    e.preventDefault()
    if (busy || disabled) return
    const common = {id:ws.id, name:title, event}
    if (hook) change({op:'edit',...common, hookId:hook.id})
    else if (!creating) change({op:'bind',...common, path:selected})
    else if (file.success) change({op:'add',...common, filename:file.data})
  }}>
    <label>Hook 名称<ui.Input data-modal-autofocus maxLength={80} value={title} placeholder="例如：自动整理输入" onChange={e => setName(e.target.value)}/></label>
    <div className="es-event">监听事件<Picker label="监听事件" wide filter options={choices} value={event}
      onChoose={id => { if (id === 'input.enter' || id === 'prompt.beforeSend' || id === 'prompt.afterSend') setEvent(id) }}/></div>
    {hook ? <div className="es-linked es-row"><ui.FileTypeIcon path={hook.entry} size={16}/><span>{hook.entry}</span></div> :
      <div className="es-entry">
        <ui.SegmentedControl id={id} label="入口文件" value={mode} options={modes} onChange={setMode} disabled={busy}/>
        <div role="tabpanel" id={`${id}-${mode}-panel`} aria-labelledby={`${id}-${mode}`}>
          {creating ? <>
            <div className="es-filename" data-invalid={!!issue}>
              <span>src/hooks/</span>
              <input aria-label="文件名" aria-invalid={!!issue} value={value} maxLength={83} autoComplete="off" spellCheck={false} placeholder="clean-input" onChange={e => setStem(e.target.value)}/>
              {!/\.ts$/i.test(value) && <span>.ts</span>}
            </div>
            {issue && <div className="es-error" role="alert">{issue}</div>}
          </> : loadError ? <div className="es-error" role="alert">{loadError}</div> : files ?
            <FileChoice paths={available} selected={selected} choose={select}/> : <div className="es-note" role="status">正在读取文件…</div>}
        </div>
      </div>}
    <Actions busy={busy} disabled={disabled} cancel={cancel} submit={hook ? '保存' : creating ? '创建' : '绑定'}/>
  </form>
}

function WorkspaceDialog({studio,ws}: {studio:Studio; ws?:Workspace}) {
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
        close(); studio.choose(ws.id); void studio.open(entry)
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

function FileDialog({studio,action}: {studio:Studio; action:FilePrompt}) {
  const [name,setName] = React.useState('')
  const [error,setError] = React.useState('')
  const remove = action.kind === 'delete'
  const title = (remove ? '删除' : '新建') + (action.directory ? '文件夹' : '文件')
  const ws = studio.catalog.find(w => w.id === action.id)
  const bound = remove ? ws?.hooks.filter(h => under(h.entry,action.path)) ?? [] : []
  const close = () => { if (!studio.managing) { studio.filePrompt=undefined; studio.publish() } }
  return <Dialog title={title} busy={studio.managing} error={error} close={close}>
    <form className="es-fields" onSubmit={e => {
      e.preventDefault()
      void studio.manage(remove ? action : {...action,name}).catch(error => setError(problem(error)))
    }}>
      {remove ? <>
        <div>确认删除 <strong>{action.path}</strong>{action.directory && ' 及其全部内容'}？</div>
        {bound.length > 0 && <div className="es-issue">同时移除 {bound.length} 个 Hook 的绑定：{bound.map(h => h.name).join('、')}</div>}
      </> : <>
        <label>{action.directory ? '文件夹名称' : '文件名'}<ui.Input data-modal-autofocus value={name} maxLength={180}
          placeholder={action.directory ? '例如：utils' : '例如：format.ts'} onChange={e => setName(e.target.value)}/></label>
        <span className="es-muted">{ws?.name}{action.folder && ` / ${action.folder}`}</span>
      </>}
      <div className="es-dialog-actions es-row">
        <ui.Button variant="ghost" type="button" data-modal-autofocus={remove || undefined} disabled={studio.managing} onClick={close}>取消</ui.Button>
        <ui.Button variant="primary" type="submit" className={remove ? 'es-delete' : undefined} disabled={studio.managing || (!remove && !name.trim())}>
          {remove ? '删除' : '创建'}</ui.Button>
      </div>
    </form>
  </Dialog>
}

export function Dialogs({studio}: {studio: Studio}) {
  if (studio.filePrompt) return <FileDialog studio={studio} action={studio.filePrompt}/>
  if (studio.discard) {
    const tab = studio.discard
    const cancel = () => { studio.discard = undefined; studio.publish() }
    return <ui.Modal open className="es-modal" title="文件有未保存的改动" closeLabel="关闭" tone="warning" onClose={cancel}
      footer={<><ui.Button variant="outline" onClick={cancel}>继续编辑</ui.Button>
        <ui.Button variant="primary" onClick={() => studio.close(tab, true)}>放弃改动</ui.Button></>}>
      放弃改动后，{tab.path} 将关闭，未保存的内容将丢失。
    </ui.Modal>
  }
  if (!studio.edit) return null
  return <WorkspaceDialog key={studio.edit} studio={studio} ws={studio.catalog.find(w => w.id === studio.edit)}/>
}
