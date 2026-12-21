import { events, type LogRecord, type Workspace } from '../shared/protocol.js'
import { React, ui, type Source } from './native.js'
import type { Studio } from './studio.js'

export const noSession = ':no-session'
export const unassigned = ':unassigned'
interface Choice { label:string; hint?:string; keywords?:string; parent?:string }
type Choices = Map<string,Choice>
type Filters = Studio['filters']

function useList(source?:Source) {
  const subscribe = React.useCallback((fn:()=>void) => source?.subscribe(fn) ?? (() => {}),[source])
  return React.useSyncExternalStore(subscribe, () => source?.getSnapshot())
}

// Follow the same authoritative membership as DSH’s sidebar, never guess from a path prefix.
function directoryIndex(workspaces:unknown, sessions:unknown) {
  const dsh:Choices = new Map(), session:Choices = new Map(), owners = new Map<string,string>()
  if (workspaces && typeof workspaces === 'object' && 'items' in workspaces && Array.isArray(workspaces.items)) {
    for (const row of workspaces.items as unknown[]) {
      if (!row || typeof row !== 'object' || !('workspaceId' in row) || typeof row.workspaceId !== 'string' ||
          !('title' in row) || typeof row.title !== 'string' || !('sessionIds' in row) || !Array.isArray(row.sessionIds)) continue
      const label = row.title === 'default-workspace' ? '默认工作区' : row.title
      const hint = 'path' in row && typeof row.path === 'string' ? row.path : undefined
      dsh.set(row.workspaceId,{label,hint,keywords:row.title})
      for (const id of row.sessionIds) if (typeof id === 'string') owners.set(id,row.workspaceId)
    }
  }
  dsh.set(unassigned,{label:'未归属工作区'})
  session.set(noSession,{label:'无会话',hint:'启动或手动检查',parent:unassigned})
  if (sessions && typeof sessions === 'object' && 'byId' in sessions && sessions.byId && typeof sessions.byId === 'object') {
    for (const [id, row] of Object.entries(sessions.byId as Record<string,unknown>)) {
      if (row && typeof row === 'object' && 'displayTitle' in row && typeof row.displayTitle === 'string') {
        session.set(id,sessionChoice(id,row.displayTitle,owners.get(id) ?? unassigned,dsh))
      }
    }
  }
  return {dsh,session,owners}
}

function sessionChoice(id:string, title:string, parent:string, dsh:Choices):Choice {
  const label = title || id
  const shortId = id.replace(/^session-/, '').slice(0,8)
  const hint = [dsh.get(parent)?.label, label !== id && shortId].filter(Boolean).join(' · ')
  return {label,hint,parent}
}

// Catalog sizes can be much larger than the 500-row log buffer. Reindex only when the catalog changes.
function scriptIndex(catalog:Workspace[]) {
  const workspace:Choices = new Map(), hook:Choices = new Map()
  for (const ws of catalog) {
    workspace.set(ws.id,{label:ws.name,hint:ws.root})
    for (const h of ws.hooks) hook.set(h.id,{label:h.name,hint:`${ws.name} · ${h.entry}`,parent:ws.id})
  }
  return {workspace,hook}
}

export function useFilterIndex(studio:Studio,records:LogRecord[]) {
  const workspaces = useList(studio.directory?.workspaces)
  const sessions = useList(studio.directory?.sessions)
  const directory = React.useMemo(() => directoryIndex(workspaces,sessions),[workspaces,sessions])
  const scripts = React.useMemo(() => scriptIndex(studio.catalog),[studio.catalog])
  return React.useMemo(() => {
    // Keep entries removed since the log was written, without mutating the live catalogs.
    const {dsh,owners} = directory
    let {session} = directory, {workspace,hook} = scripts
    for (const r of records) {
      if (!workspace.has(r.workspaceId)) {
        if (workspace === scripts.workspace) workspace = new Map(workspace)
        workspace.set(r.workspaceId,{label:r.workspace})
      }
      if (!hook.has(r.hookId)) {
        if (hook === scripts.hook) hook = new Map(hook)
        hook.set(r.hookId,{label:r.hook,hint:`${r.workspace} · ${r.entry}`,parent:r.workspaceId})
      }
      if (r.sessionId && !session.has(r.sessionId)) {
        if (session === directory.session) session = new Map(session)
        session.set(r.sessionId,sessionChoice(r.sessionId,'',owners.get(r.sessionId) ?? unassigned,dsh))
      }
    }
    return {workspace,hook,dsh,session,event:eventChoices}
  },[directory,scripts,records])
}

const eventChoices:Choices = new Map(Object.entries(events).map(([id,e]) => [id,{label:e.label,hint:id}]))
const batchSize = 32
const moreId = ':next-batch'

function FilterMenu({name,choices,value,parent,choose}: {
  name:string; choices:Choices; value:string; parent?:string; choose(id:string):void
}) {
  const [open,setOpen] = React.useState(false)
  const [query,search] = React.useState('')
  const [limit,setLimit] = React.useState(batchSize)
  const caption = `${name === 'Hook' || name.startsWith('DSH') ? ' ' : ''}${name}`
  const all = `全部${caption}`
  const label = value ? choices.get(value)?.label ?? value : all
  const change = (text:string) => { search(text); setLimit(batchSize) }
  const close = () => { setOpen(false); change('') }
  const matches = React.useMemo(() => {
    if (!open) return []
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
    const list:{id:string; item:Choice}[] = []
    if (!terms.length) {
      list.push({id:'',item:{label:all}})
      const item = choices.get(value)
      if (item && (!parent || item.parent === parent)) list.push({id:value,item})
    }
    for (const [id,item] of choices) {
      if (parent && item.parent !== parent) continue
      if (terms.length) {
        const haystack = [item.label,item.hint,item.keywords,id].join(' ').toLowerCase()
        if (!terms.every(term => haystack.includes(term))) continue
      }
      if (id === value && !terms.length) continue
      list.push({id,item})
      if (list.length > limit) break
    }
    return list
  },[open,choices,query,parent,value,all,limit])
  const items = matches.slice(0,limit).map(({id,item}) => ({id,
    label:<span className="es-filter-item" title={[item.label,item.hint,id].filter(Boolean).join(' · ')}>
      <span>{item.label}</span>{item.hint && <small>{item.hint}</small>}
    </span>,
  }))
  return <ui.Menu open={open} autoFocus portal dense listClassName="es-menu es-filter-menu" maxVisibleRows={8}
    selectedId={value} onClose={close} items={items}
    footer={matches.length > limit ? [{id:moreId,label:'显示更多'}] : undefined}
    onSelect={id => {
      if (id === moreId) { setLimit(n => n+batchSize); return }
      close(); choose(id)
    }}
    search={{label:`搜索${caption}`, clearLabel:'清空搜索', value:query, onChange:change, emptyMessage:'没有匹配项'}}
    anchor={<ui.Button type="button" variant="outline" size="sm" className="es-picker" data-active={!!value}
      aria-label={`筛选${caption}`} title={`${name}：${label}`} aria-expanded={open} onClick={() => setOpen(!open)}>
      <span>{label}</span><ui.IconChevronDownOutlineRegular size={14}/>
    </ui.Button>}/>
}

export function DebugFilters({index,filter,update}: {
  index:ReturnType<typeof useFilterIndex>; filter:Filters; update(part:Partial<Filters>):void
}) {
  return <div className="es-log-filters">
    <FilterMenu name="脚本工作区" value={filter.workspace} choices={index.workspace}
      choose={workspace => update({workspace,hook:workspace === filter.workspace ? filter.hook : ''})}/>
    <FilterMenu name="Hook" value={filter.hook} choices={index.hook} parent={filter.workspace} choose={hook => update({hook})}/>
    <FilterMenu name="事件" value={filter.event} choices={index.event} choose={event => update({event})}/>
    <FilterMenu name="DSH 工作区" value={filter.dsh} choices={index.dsh}
      choose={dsh => update({dsh,session:dsh === filter.dsh ? filter.session : ''})}/>
    <FilterMenu name="会话" value={filter.session} choices={index.session} parent={filter.dsh} choose={session => update({session})}/>
  </div>
}
