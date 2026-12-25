import type * as ReactAPI from 'react'
import type * as Primitives from '@deepseek-ai/dsh-client-ui-primitives'
import type { PanelScope } from './host.js'

export let React: typeof ReactAPI
export let ui: typeof Primitives
export interface Require {
  (name: 'react'): typeof ReactAPI
  (name: '@deepseek-ai/dsh-client-ui-primitives'): typeof Primitives
}
export function bind(require: Require) {
  React = require('react')
  const primitives = require('@deepseek-ai/dsh-client-ui-primitives')
  // 0.2.2-rc.5 未导出终端图标，调试页和菜单共用旧版的列表图标。
  ui = primitives.IconTerminalOutlineRegular !== undefined ? primitives : {
    ...primitives, IconTerminalOutlineRegular: primitives.IconListPenOutlineRegular,
  }
}

const slot = (directory: boolean) => `sidebar.right.tab.${directory ? 'files' : 'document'}.actions`
export function openEntry(scope: PanelScope, directory: boolean) {
  return scope.slots.entries(slot(directory)).find(e => e.options.id === 'open-in-app')
}
export interface Source { subscribe(listener: () => void): () => void; getSnapshot(): unknown }
export function observable(value: unknown): value is Source {
  return !!value && typeof value === 'object' && 'subscribe' in value && typeof value.subscribe === 'function'
    && 'getSnapshot' in value && typeof value.getSnapshot === 'function'
}

// Both DSH header controls are session-independent once given their injected sources
// and an absolute Host path. Bind only the hooks each control actually consumes.
export function FileAction({ scope, path, directory = false }: { scope: PanelScope; path: string; directory?: boolean }) {
  const entry = React.useSyncExternalStore(fn => scope.slots.subscribe(slot(directory), fn), () => openEntry(scope, directory))
  const props = React.useMemo(() => {
    if (!entry?.locale || !entry.inject) return
    const { hooks, ...face } = entry.inject()
    if (!hooks || typeof hooks !== 'object') return
    const keys = directory ? ['openInAppApps','openInAppChoice','openInAppLaunch','shortcuts'] : ['openInAppDesktop']
    for (const key of keys) {
      const source: unknown = Reflect.get(hooks, key)
      if (!observable(source)) return
      face[`use${key[0].toUpperCase()}${key.slice(1)}`] = (select: (v: unknown) => unknown) =>
        select(React.useSyncExternalStore(cb => source.subscribe(cb), () => source.getSnapshot()))
    }
    return { ...face, t: scope.locale.bind(entry.locale) }
  }, [scope, entry, directory])
  if (!props || typeof entry?.component !== 'function') return null
  const Action = entry.component as ReactAPI.ComponentType<{absolutePath: string}>
  return <Action {...props} absolutePath={path} />
}

export function Search({ value, onChange, label }: { value: string; onChange(value: string): void; label: string }) {
  return <div className="es-search"><ui.Input aria-label={label} placeholder={label} value={value}
    icon={<ui.IconSearchOutlineRegular size={15}/>} onChange={e => onChange(e.target.value)}
    onKeyDown={e => { if (e.key === 'Escape' && value) { e.stopPropagation(); onChange('') } }} />
    {value && <button type="button" className="es-clear" aria-label="清空搜索" onClick={() => onChange('')}><ui.IconCloseOutlineRegular size={13}/></button>}
  </div>
}

type MenuProps = ReactAPI.ComponentProps<typeof Primitives.Menu>

// 旧版 Menu 忽略 search，但仍会把 children 放进菜单的滚动区。
function LegacySearch({search,items,onSelect}: MenuProps) {
  const marker = React.useRef<HTMLDivElement>(null)
  const [needed, setNeeded] = React.useState(false)
  React.useLayoutEffect(() => {
    const menu = marker.current?.closest('.es-menu')
    setNeeded(!!menu && !menu.querySelector('input'))
  }, [])
  if (!search) return null
  const first = items?.[0]
  return <div className="es-menu-search" ref={marker} hidden={!needed}>
    {needed && <ui.Input type="search" autoFocus aria-label={search.label} placeholder={search.label}
      value={search.value} onChange={e => search.onChange(e.target.value)}
      onKeyDown={e => {
        if (e.key === 'Home' || e.key === 'End') e.stopPropagation()
        if (e.key !== 'Enter' || e.nativeEvent.isComposing) return
        e.preventDefault()
        if (first && !('type' in first) && !first.disabled) onSelect?.(first.id)
      }} />}
    {needed && !items?.length && <div role="status">{search.emptyMessage}</div>}
  </div>
}

export function SearchMenu(props: MenuProps) {
  return <ui.Menu {...props}>{props.search && <LegacySearch {...props}/>}</ui.Menu>
}

export interface Option { id: string; label: string; danger?: boolean }
export function Picker({ label, value, options, onChoose, filter, wide, more }: {
  label: string; value?: string; options: Option[]; onChoose(id: string): void; filter?: boolean; wide?: boolean; more?: boolean
}) {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState('')
  const close = () => { setOpen(false); setQuery('') }
  const selected = options.find(i => i.id === value)?.label
  return <SearchMenu open={open} portal dense autoFocus listClassName="es-menu" align={more ? 'end' : 'start'} minWidthFromAnchor={wide}
    selectedId={value} onClose={close} onSelect={item => { close(); onChoose(item) }}
    search={filter ? { label:'搜索事件', clearLabel:'清空搜索', value:query, onChange:setQuery, emptyMessage:'没有匹配的事件' } : undefined}
    items={options.filter(item => `${item.label} ${item.id}`.toLowerCase().includes(query.trim().toLowerCase()))}
    anchor={<ui.Button type="button" size="sm" variant={more ? 'ghost' : 'outline'} className={more ? 'es-icon' : 'es-picker'}
      aria-label={label} aria-expanded={open} onClick={() => setOpen(!open)}>
      {more ? <ui.IconEllipsisOutlineRegular size={16}/> : <><span>{selected ?? label}</span><ui.IconChevronDownOutlineRegular size={14}/></>}
    </ui.Button>} />
}
