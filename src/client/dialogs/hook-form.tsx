import { recipes } from '../../shared/templates.js'
import { events, filename, isEntry, problem, tree, type Change, type Hook, type Workspace } from '../../shared/protocol.js'
import { isEvent } from '../../shared/events.js'
import { call } from '../platform/host.js'
import { React, Picker, Search, ui } from '../platform/native.js'
import { Actions } from './frame.js'

const choices = Object.entries(events).map(([id, event]) => ({id, label:`${event.label} · ${id}`}))

type Mode = 'create' | 'select'
const modes = [{value:'create', label:'创建文件'}, {value:'select', label:'选择文件'}] as const
const stemOf = (path: string) => path.split('/').at(-1)?.replace(/\.m?ts$/, '').slice(0,80) ?? ''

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

export function HookForm({ws, hook, path, busy, change, cancel}: {
  ws:Workspace; hook?:Hook; path?:string; busy:boolean; change(action:Change):void; cancel():void
}) {
  const id = React.useId()
  const [name,setName] = React.useState(hook?.name)
  const [event,setEvent] = React.useState<Hook['event']>(hook?.event ?? 'input.enter')
  const [command,setCommand] = React.useState(hook?.commandName ?? '')
  const [template,setTemplate]=React.useState('')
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
  const commandName = event === 'command.invoked' ? command.trim() : undefined
  const invalidCommand = commandName !== undefined && !/^[a-z][a-z0-9_-]{0,47}$/.test(commandName)
  const disabled = invalidCommand || !title.trim() || (!hook && (creating ? !file.success || !!conflict : !available.includes(selected)))
  return <form className="es-fields" onSubmit={e => {
    e.preventDefault()
    if (busy || disabled) return
    const common = {id:ws.id, expected:ws.revision,name:title, event, commandName}
    if (hook) change({op:'edit',...common, hookId:hook.id})
    else if (!creating) change({op:'bind',...common, path:selected})
    else if (file.success) change({op:'add',...common, filename:file.data,template:template||undefined})
  }}>
    <label>Hook 名称<ui.Input data-modal-autofocus maxLength={80} value={title} placeholder="例如：自动整理输入" onChange={e => setName(e.target.value)}/></label>
    {!hook&&creating&&<div className="es-event">脚本模板<Picker label="脚本模板" wide value={template||'empty'} options={[{id:'empty',label:'空白脚本'},...Object.entries(recipes).map(([id,t])=>({id,label:t.label}))]}
      onChoose={id=>{const recipe=recipes[id];setTemplate(recipe?id:'');if(recipe){setEvent(recipe.event);setName(recipe.label);setStem(id)}}}/></div>}
    <div className="es-event">监听事件<Picker label="监听事件" wide filter options={choices} value={event}
      onChoose={id => { if (isEvent(id)){setEvent(id);setTemplate('')} }}/></div>
    {event === 'command.invoked' && <label>命令名称（不含 /）
      <ui.Input value={command} placeholder="split-images" maxLength={48} onChange={e=>setCommand(e.target.value)}/>
      {invalidCommand && <span className="es-note">以小写字母开头，仅限小写字母、数字、短横线和下划线。</span>}
    </label>}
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
