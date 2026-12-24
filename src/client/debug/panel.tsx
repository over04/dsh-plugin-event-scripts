import { cleared, events, logFrame, logLimit, type LogRecord } from '../../shared/protocol.js'
import {download,manage} from '../toolbox/common.js'
import { call, endpointUrl } from '../platform/host.js'
import { React, Search, ui } from '../platform/native.js'
import type { Studio } from '../state/studio.js'
import { emptyFilter } from '../state/project.js'
import { noSession, unassigned, useFilterIndex } from './directory.js'
import { DebugFilters } from './filters.js'
import { levels, sources, LogDetails, LogRow } from './rows.js'

function useLogs(paused:boolean) {
  const [limit,showLimit]=React.useState(500),[overflow,dropped]=React.useState(0)
  const [records,setRecords] = React.useState<LogRecord[]>([])
  const [state,setState] = React.useState('连接中')
  React.useEffect(() => {
    if (paused) return
    const url = endpointUrl()
    url.searchParams.set('stream','debug')
    const stream = new EventSource(url)
    stream.onerror = () => setState('重连中')
    stream.onmessage = ({data}) => {
      let input: unknown
      try { input = JSON.parse(data) } catch { return }
      const frame = logFrame.safeParse(input)
      if (!frame.success) { setState('日志格式错误'); return }
      const {records:next,reset} = frame.data
      showLimit(frame.data.limit??logLimit);dropped(frame.data.overflow??0)
      setRecords(previous => (reset ? next : previous.concat(next)).slice(-(frame.data.limit??logLimit)))
      setState('实时')
    }
    return () => stream.close()
  },[paused])
  return {limit,overflow,records, state:paused ? '已暂停' : state, reset:() => setRecords([])}
}


export function DebugPanel({studio}: {studio:Studio}) {
  const [paused,pause] = React.useState(false)
  const [confirmation,confirm] = React.useState(false)
  const {limit,overflow,records,state,reset} = useLogs(paused)
  const [from,setFrom]=React.useState(''),[until,setUntil]=React.useState(''),[options,show]=React.useState(false)
  const filter = studio.filters
  const update = (part:Partial<typeof filter>) => { studio.filters = {...filter,...part}; studio.publish() }
  const index = useFilterIndex(studio,records)
  const terms = filter.query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const results = records.filter(row => {
    if((from&&row.time<Date.parse(from))||(until&&row.time>Date.parse(until)))return false
    const id = row.sessionId ?? noSession
    const session = index.session.get(id)
    const dsh = session?.parent ?? unassigned
    if ((filter.session && filter.session !== id) || (filter.dsh && filter.dsh !== dsh)) return false
    if ((filter.workspace && row.workspaceId !== filter.workspace) || (filter.hook && row.hookId !== filter.hook) ||
        (filter.event && filter.event !== row.event)) return false
    if (!terms.length) return true
    const text = [row.text,row.hook,row.workspace,row.entry,row.event,events[row.event].label,row.sessionId,row.level,levels[row.level],
      sources[row.source],session?.label,index.dsh.get(dsh)?.label,index.dsh.get(dsh)?.hint,dsh].join(' ').toLowerCase()
    return terms.every(word => text.includes(word))
  })
  const visible = results.filter(row => !filter.level || row.level === filter.level).reverse()
  const clear = async () => {
    try {
      if(filter.workspace||filter.hook)await manage({action:'clear',workspace:filter.workspace||undefined,hook:filter.hook||undefined},cleared)
      else await call({op:'clearLogs'},cleared)
      if(paused){reset();pause(false)}confirm(false)
    }
    catch (error) { studio.fail(error) }
  }
  const [selected,select] = React.useState<number>()
  const item = visible.find(row => row.seq === selected)
  const close = () => select(undefined)
  React.useEffect(() => { if (!item && selected !== undefined) select(undefined) },[item,selected])
  const active = Object.values(filter).some(Boolean)
  return <section className="es-debug" aria-label="调试日志">
    <div className="es-debug-head es-row">
      <div className="es-levels es-row" role="group" aria-label="日志级别">
        {[['','全部'],...Object.entries(levels)].map(([level,label]) =>
          <button key={level} type="button" aria-pressed={level === filter.level} data-level={level} onClick={() => update({level})}>
            {label}<span>{level ? results.filter(row => row.level === level).length : results.length}</span>
          </button>)}
      </div>
      <div className="es-spacer"/>
      <Search label="搜索日志、脚本或会话" value={filter.query} onChange={query => update({query})}/>
      <ui.Button variant="ghost" size="sm" className="es-icon" title="时间筛选与导出" aria-label="时间筛选与导出" onClick={()=>show(!options)}><ui.IconSettingsOutlineRegular size={15}/></ui.Button>
      <ui.Button variant="ghost" size="sm" className="es-icon" aria-label={paused ? '继续' : '暂停'} title={paused ? '继续' : '暂停'} onClick={() => pause(!paused)}>
        {paused ? <ui.IconPlayOutlineRegular size={15}/> : <ui.IconPauseOutlineRegular size={15}/>}</ui.Button>
      <ui.Button variant="ghost" size="sm" className="es-icon" title="清空日志" aria-label="清空日志" disabled={!records.length} onClick={() => confirm(true)}><ui.IconTrashOutlineRegular size={15}/></ui.Button>
    </div>
    {options&&<div className="es-conflict"><label>从 <input type="datetime-local" value={from} onChange={e=>setFrom(e.target.value)}/></label><label>到 <input type="datetime-local" value={until} onChange={e=>setUntil(e.target.value)}/></label>
      <button onClick={()=>download('脚本日志.json',visible)}>导出显示的日志</button><button onClick={()=>studio.openTool('日志设置')}>日志设置</button></div>}
    <div className="es-filter-bar es-row">
      <DebugFilters index={index} filter={filter} update={update}/>
      <ui.Button className="es-icon" title="重置筛选" aria-label="重置筛选" disabled={!active&&!from&&!until} variant="ghost" size="sm" onClick={() => {setFrom('');setUntil('');update(emptyFilter)}}><ui.IconRefreshOutlineRegular size={14}/></ui.Button>
    </div>
    {visible.length ? <div className="es-ledger" data-open={!!item} onKeyDown={e => {
      if (item && e.key === 'Escape') close()
    }}>
      <ol className="es-log-list" aria-label="运行日志">{visible.map(row => <LogRow key={row.seq} item={row} index={index}
        selected={row.seq === selected} select={() => select(row.seq === selected ? undefined : row.seq)}/>)}</ol>
      {item && <LogDetails key={item.seq} item={item} index={index} studio={studio} close={close} update={update}/>}
    </div> : <div className="es-empty"><ui.IconTerminalOutlineRegular size={28}/>
      <strong>{records.length ? '没有匹配的日志' : '暂无日志'}</strong>
      {!records.length && <code>ctx.get_run().log.info("hello")</code>}
    </div>}
    <div className="es-status">
      <span className="es-live" data-live={state === '实时'} role="status">{state}</span>
      <span>显示 {visible.length} / {records.length} 条 · 保留最近 {limit} 条{overflow>0&&` · 已淘汰 ${overflow} 条`}</span>
    </div>
    {confirmation && <ui.Modal open className="es-modal" title={filter.hook?'清空当前 Hook 日志？':filter.workspace?'清空当前工作区日志？':'清空全部日志？'} closeLabel="关闭" onClose={() => confirm(false)}
      footer={<><ui.Button variant="ghost" onClick={() => confirm(false)}>取消</ui.Button>
        <ui.Button variant="primary" className="es-delete" onClick={() => void clear()}>确认清空</ui.Button></>}>
      {filter.hook?'当前 Hook':filter.workspace?'当前工作区':'所有工作区'}的调试日志都将被清空，包括时间和关键词筛选隐藏的记录。
    </ui.Modal>}
  </section>
}
