import { cleared, events, logFrame, logLimit, type LogRecord } from '../shared/protocol.js'
import { call, endpointUrl } from './host.js'
import { React, Search, ui } from './native.js'
import { DebugFilters, noSession, unassigned, useFilterIndex } from './debug-filters.js'
import { emptyFilter, type Studio } from './studio.js'

const sources = {script:'脚本日志',runtime:'运行错误',compile:'编译错误'}
const levels = {info:'信息',warn:'警告',error:'错误'}

function useLogs(paused:boolean) {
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
      setRecords(previous => (reset ? next : previous.concat(next)).slice(-logLimit))
      setState('实时')
    }
    return () => stream.close()
  },[paused])
  return {records, state:paused ? '已暂停' : state, reset:() => setRecords([])}
}

type FilterIndex = ReturnType<typeof useFilterIndex>
type Filters = Studio['filters']

function originOf(item:LogRecord, index:FilterIndex) {
  const session = index.session.get(item.sessionId ?? noSession)
  const workspaceId = session?.parent ?? unassigned
  const dsh = index.dsh.get(workspaceId)?.label ?? '未归属工作区'
  const title = session?.label ?? item.sessionId ?? '无会话'
  return {workspaceId,dsh,title}
}

function LogDetails({item,index,studio,close,update}: {
  item:LogRecord; index:FilterIndex; studio:Studio; close():void; update(part:Partial<Filters>):void
}) {
  const {workspaceId,dsh,title} = originOf(item,index)
  const date = new Date(item.time)
  const time = `${date.toLocaleString()}.${String(date.getMilliseconds()).padStart(3,'0')}`
  const ws = studio.catalog.find(w => w.id === item.workspaceId)
  const entry = ws?.hooks.find(h => h.id === item.hookId)?.entry ?? item.entry
  const copy = async () => {
    const origin = item.sessionId ? `${dsh} / ${title} · ${item.sessionId}` : '无会话'
    const ok = await ui.writeClipboard(`${time} [${item.level}] ${item.workspace} / ${item.hook} · ${item.event} · ${origin}\n${item.text}`)
    studio.notify(ok ? '日志已复制' : '复制失败',ok)
  }
  return <aside className="es-inspector" aria-label="日志详情" data-level={item.level}>
    <div className="es-row es-inspector-head">
      <span className="es-level">{levels[item.level]}</span><strong>{sources[item.source]}</strong><div className="es-spacer"/>
      <ui.Button variant="ghost" size="sm" title="复制日志" aria-label="复制日志" className="es-icon" onClick={() => void copy()}>
        <ui.IconCopyOutlineRegular size={15}/></ui.Button>
      <ui.Button variant="ghost" size="sm" className="es-icon" title="关闭详情" aria-label="关闭详情" onClick={close}>
        <ui.IconCloseOutlineRegular size={15}/></ui.Button>
    </div>
    <div className="es-inspector-body">
      <h3>日志</h3><pre>{item.text}</pre>
      <h3>来源</h3>
      <dl>
        <dt>时间</dt><dd>{time}</dd>
        <dt>脚本工作区</dt><dd>{item.workspace}</dd>
        <dt>Hook</dt><dd><button title="仅看此 Hook" onClick={() => update({workspace:item.workspaceId,hook:item.hookId})}>{item.hook}</button></dd>
        <dt>事件</dt><dd>{events[item.event].label}<small>{item.event}</small></dd>
        <dt>入口</dt><dd><button aria-label="打开脚本" title="打开脚本" disabled={!ws} onClick={() => {
          studio.debug = false; studio.choose(item.workspaceId); void studio.open(entry)
        }}>{entry} <ui.IconRightUpOutlineRegular size={12}/></button></dd>
        {item.sessionId ? <>
          <dt>DSH 工作区</dt><dd>{dsh}</dd>
          <dt>会话</dt><dd><button title="仅看此会话" onClick={() => update({dsh:workspaceId,session:item.sessionId})}>{title}</button>
            {title !== item.sessionId && <small>{item.sessionId}</small>}</dd>
        </> : <><dt>会话</dt><dd>无会话</dd></>}
      </dl>
    </div>
  </aside>
}

function LogRow({item,index,selected,select}: {item:LogRecord; index:FilterIndex; selected:boolean; select():void}) {
  const date = new Date(item.time)
  const {dsh,title} = originOf(item,index)
  return <li className="es-log" data-level={item.level}>
    <button type="button" className="es-log-line" aria-expanded={selected} onClick={select}>
      <time title={date.toLocaleString()}>{date.toTimeString().slice(0,8)}<span>.{String(date.getMilliseconds()).padStart(3,'0')}</span></time>
      <span className="es-level">{levels[item.level]}</span>
      <span className="es-log-name" title={`${item.workspace} / ${item.hook}`}>{item.hook}</span>
      <span className="es-log-event" title={events[item.event].label}>{item.event}</span>
      <span className="es-session" title={`${dsh} / ${title}`}>{title}</span>
      <span className="es-log-text">{item.text}</span>
    </button>
  </li>
}

export function DebugPanel({studio}: {studio:Studio}) {
  const [paused,pause] = React.useState(false)
  const [confirmation,confirm] = React.useState(false)
  const {records,state,reset} = useLogs(paused)
  const filter = studio.filters
  const update = (part:Partial<typeof filter>) => { studio.filters = {...filter,...part}; studio.publish() }
  const index = useFilterIndex(studio,records)
  const terms = filter.query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const results = records.filter(row => {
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
    try { await call({op:'clearLogs'},cleared); if (paused) reset(); confirm(false) }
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
      <ui.Button variant="ghost" size="sm" className="es-icon" aria-label={paused ? '继续' : '暂停'} title={paused ? '继续' : '暂停'} onClick={() => pause(!paused)}>
        {paused ? <ui.IconPlayOutlineRegular size={15}/> : <ui.IconPauseOutlineRegular size={15}/>}</ui.Button>
      <ui.Button variant="ghost" size="sm" className="es-icon" title="清空日志" aria-label="清空日志" disabled={!records.length} onClick={() => confirm(true)}><ui.IconTrashOutlineRegular size={15}/></ui.Button>
    </div>
    <div className="es-filter-bar es-row">
      <DebugFilters index={index} filter={filter} update={update}/>
      <ui.Button className="es-icon" title="重置筛选" aria-label="重置筛选" disabled={!active} variant="ghost" size="sm" onClick={() => update(emptyFilter)}><ui.IconRefreshOutlineRegular size={14}/></ui.Button>
    </div>
    {visible.length ? <div className="es-ledger" data-open={!!item} onKeyDown={e => {
      if (item && e.key === 'Escape') close()
    }}>
      <ol className="es-log-list" aria-label="运行日志">{visible.map(row => <LogRow key={row.seq} item={row} index={index}
        selected={row.seq === selected} select={() => select(row.seq === selected ? undefined : row.seq)}/>)}</ol>
      {item && <LogDetails key={item.seq} item={item} index={index} studio={studio} close={close} update={update}/>}
    </div> : <div className="es-empty"><ui.IconTerminalOutlineRegular size={28}/>
      <strong>{records.length ? '没有匹配的日志' : '暂无日志'}</strong>
      {!records.length && <code>context.log.info("hello")</code>}
    </div>}
    <div className="es-status">
      <span className="es-live" data-live={state === '实时'} role="status">{state}</span>
      <span>显示 {visible.length} / {records.length} 条 · 保留最近 {logLimit} 条</span>
    </div>
    {confirmation && <ui.Modal open className="es-modal" title="清空全部日志？" closeLabel="关闭" onClose={() => confirm(false)}
      footer={<><ui.Button variant="ghost" onClick={() => confirm(false)}>取消</ui.Button>
        <ui.Button variant="primary" className="es-delete" onClick={() => void clear()}>确认清空</ui.Button></>}>
      所有工作区的调试日志都将被清空。
    </ui.Modal>}
  </section>
}
