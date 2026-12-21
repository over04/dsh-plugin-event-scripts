import type * as ReactAPI from 'react'
import type * as Primitives from '@deepseek-ai/dsh-client-ui-primitives'
import type { PanelScope } from './host.js'

export let React: typeof ReactAPI
export let ui: typeof Primitives
export interface Require {
  (name: 'react'): typeof ReactAPI
  (name: '@deepseek-ai/dsh-client-ui-primitives' | '@deepseek-ai/dsh-client-ui-primitives/client'): typeof Primitives
}
export function bind(require: Require) {
  React = require('react')
  try { ui = require('@deepseek-ai/dsh-client-ui-primitives') }
  catch { ui = require('@deepseek-ai/dsh-client-ui-primitives/client') }
}

const actions = 'sidebar.right.tab.document.actions'
interface Source { subscribe(listener: () => void): () => void; getSnapshot(): boolean | null }
function observable(value: unknown): value is Source {
  return !!value && typeof value === 'object' && 'subscribe' in value && typeof value.subscribe === 'function'
    && 'getSnapshot' in value && typeof value.getSnapshot === 'function'
}

// A global panel has no SessionProvider. Reuse DSH's registered OpenPathAction
// and its own injected controller instead of creating a fake session or launching apps.
export function FileAction({ scope, path }: { scope: PanelScope; path: string }) {
  const entry = React.useSyncExternalStore(fn => scope.slots.subscribe(actions, fn), () =>
    scope.slots.entries(actions).find(e => e.options.id === 'open-in-app'))
  const props = React.useMemo(() => {
    if (!entry?.locale || !entry.inject) return
    const { hooks, ...face } = entry.inject()
    if (!hooks || typeof hooks !== 'object' || !('openInAppDesktop' in hooks)) return
    const source = hooks.openInAppDesktop
    if (!observable(source)) return
    return { ...face, t: scope.locale.bind(entry.locale), useOpenInAppDesktop: (select: (v: boolean|null) => unknown) =>
      select(React.useSyncExternalStore(cb => source.subscribe(cb), () => source.getSnapshot())) }
  }, [scope, entry])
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

export interface Option { id: string; label: string; danger?: boolean }
export function Picker({ label, value, options, onChoose, filter, wide, more }: {
  label: string; value?: string; options: Option[]; onChoose(id: string): void; filter?: boolean; wide?: boolean; more?: boolean
}) {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState('')
  const close = () => { setOpen(false); setQuery('') }
  const selected = options.find(i => i.id === value)?.label
  return <ui.Menu open={open} portal dense autoFocus align={more ? 'end' : 'start'} minWidthFromAnchor={wide}
    selectedId={value} onClose={close} onSelect={item => { close(); onChoose(item) }}
    search={filter ? { label:'搜索事件', clearLabel:'清空搜索', value:query, onChange:setQuery, emptyMessage:'没有匹配的事件' } : undefined}
    items={options.filter(item => `${item.label} ${item.id}`.toLowerCase().includes(query.trim().toLowerCase()))}
    anchor={<ui.Button type="button" size="sm" variant={more ? 'ghost' : 'outline'} className={more ? 'es-icon' : 'es-picker'}
      aria-label={label} aria-expanded={open} onClick={() => setOpen(!open)}>
      {more ? <ui.IconEllipsisOutlineRegular size={16}/> : <><span>{selected ?? label}</span><ui.IconChevronDownOutlineRegular size={14}/></>}
    </ui.Button>} />
}
