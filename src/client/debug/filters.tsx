import { React, SearchMenu, ui } from '../platform/native.js'
import type { Choice, Choices, Filters, useFilterIndex } from './directory.js'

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
  return <SearchMenu open={open} autoFocus portal dense listClassName="es-menu es-filter-menu" maxVisibleRows={8}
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
