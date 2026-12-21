import { cleared, events, logFrame, logLimit, type LogRecord } from '../shared/protocol.js'
import { call, endpointUrl } from './host.js'
import { React, Picker, Search, ui } from './native.js'
import { emptyFilter, type Studio } from './studio.js'

const sources = {script:'脚本日志',runtime:'运行错误',compile:'编译错误'}
const levels = {info:'信息',warn:'警告',error:'错误'}
const eventOptions = [{id:'', label:'全部事件'}, ...Object.entries(events).map(([id,e]) => ({id,label:e.label}))]
const options = (label:string, entries:Map<string,string>) => [{id:'',label},...[...entries].map(([id,label]) => ({id,label}))]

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

function LogRow({item,studio}: {item:LogRecord; studio:Studio}) {
  const [expanded,expand] = React.useState(false)
  const date = new Date(item.time)
  const ws = studio.catalog.find(w => w.id === item.workspaceId)
  const hook = ws?.hooks.find(h => h.id === item.hookId)
  const entry = hook?.entry ?? item.entry
  const copy = async () => {
    const ok = await ui.writeClipboard(`${date.toLocaleString()} [${item.level}] ${item.workspace} / ${item.hook} · ${item.event}\n${item.text}`)
    studio.notify(ok ? '日志已复制' : '复制失败',ok)
  }
  return <li className="es-log" data-level={item.level}>
    <button className="es-log-line" aria-expanded={expanded} onClick={() => expand(!expanded)}>
      <time title={date.toLocaleString()}>{date.toTimeString().slice(0,8)}.{String(date.getMilliseconds()).padStart(3,'0')}</time>
      <span className="es-level">{levels[item.level]}</span>
      <span className="es-log-name" title={`${item.workspace} / ${item.hook}`}>{item.hook}<small>{item.workspace}</small></span>
      <span className="es-log-event">{item.event}</span>
      <span className="es-log-text">{item.text}</span>
    </button>
    <div className="es-log-actions es-row">
      <ui.Button variant="ghost" className="es-icon" size="sm" title="打开脚本" aria-label="打开脚本" disabled={!ws} onClick={() => {
        studio.debug = false; studio.choose(item.workspaceId); void studio.open(entry)
      }}><ui.IconCodeOutlineRegular size={16}/></ui.Button>
      <ui.Button variant="ghost" className="es-icon" size="sm" title="复制日志" aria-label="复制日志" onClick={() => void copy()}>
        <ui.IconCopyOutlineRegular size={15}/></ui.Button>
    </div>
    {expanded && <div className="es-log-detail">
      <div>{date.toLocaleString()} · {sources[item.source]} · {item.workspace} / {item.hook} · {entry} · {item.event}{item.sessionId && ` · 会话 ${item.sessionId}`}</div>
      <pre>{item.text}</pre>
    </div>}
  </li>
}

export function DebugPanel({studio}: {studio:Studio}) {
  const [paused,pause] = React.useState(false)
  const [confirmation,confirm] = React.useState(false)
  const {records,state,reset} = useLogs(paused)
  const filter = studio.filters
  const update = (part:Partial<typeof filter>) => { studio.filters = {...filter,...part}; studio.publish() }
  const workspaces = new Map<string,string>(), hooks = new Map<string,string>()
  for (const item of records) {
    workspaces.set(item.workspaceId,item.workspace)
    if (!filter.workspace || filter.workspace === item.workspaceId) hooks.set(item.hookId,item.hook)
  }
  for (const ws of studio.catalog) {
    workspaces.set(ws.id,ws.name)
    if (!filter.workspace || filter.workspace === ws.id) for (const h of ws.hooks) hooks.set(h.id,h.name)
  }
  const terms = filter.query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const results = records.filter(row => {
    if ((filter.workspace && row.workspaceId !== filter.workspace) || (filter.hook && row.hookId !== filter.hook) ||
        (filter.event && filter.event !== row.event)) return false
    if (!terms.length) return true
    const text = [row.text,row.hook,row.workspace,row.entry,row.event,events[row.event].label,row.sessionId,row.level,sources[row.source]].join(' ').toLowerCase()
    return terms.every(word => text.includes(word))
  })
  const visible = results.filter(row => !filter.level || row.level === filter.level).reverse()
  const clear = async () => {
    try { await call({op:'clearLogs'},cleared); if (paused) reset(); confirm(false) }
    catch (error) { studio.fail(error) }
  }
  return <section className="es-debug" aria-label="调试日志">
    <div className="es-debug-head es-row"><strong>运行日志</strong>
      <span className="es-live" data-live={state === '实时'} role="status">{state}</span>
      <div className="es-spacer"/>
      <ui.Button variant="ghost" size="sm" icon={paused ? <ui.IconPlayOutlineRegular size={15}/> : <ui.IconPauseOutlineRegular size={15}/>} onClick={() => pause(!paused)}>
        {paused ? '继续' : '暂停'}</ui.Button>
      <ui.Button variant="ghost" size="sm" disabled={!records.length} icon={<ui.IconTrashOutlineRegular size={15}/>} onClick={() => confirm(true)}>清空</ui.Button>
    </div>
    <div className="es-log-filters es-row">
      <Search label="搜索日志、脚本或会话" value={filter.query} onChange={query => update({query})}/>
      <Picker label="筛选工作区" value={filter.workspace} options={options('全部工作区',workspaces)} onChoose={workspace => update({workspace,hook:''})}/>
      <Picker label="筛选 Hook" value={filter.hook} options={options('全部 Hook',hooks)} onChoose={hook => update({hook})}/>
      <Picker label="筛选事件" value={filter.event} options={eventOptions} onChoose={event => update({event})}/>
    </div>
    <div className="es-levels es-row" role="group" aria-label="日志级别">
      {[['','全部'],...Object.entries(levels)].map(([level,label]) =>
        <button key={level} type="button" aria-pressed={level === filter.level} data-level={level} onClick={() => update({level})}>
          {label}<span>{level ? results.filter(item => item.level === level).length : results.length}</span>
        </button>)}
      <div className="es-spacer"/>
      {Object.values(filter).some(Boolean) && <ui.Button className="es-reset" variant="ghost" size="sm" onClick={() => update(emptyFilter)}>重置筛选</ui.Button>}
    </div>
    {visible.length ? <ol className="es-log-list">{visible.map(item => <LogRow key={item.seq} item={item} studio={studio}/>)}</ol> :
      <div className="es-empty"><ui.IconTerminalOutlineRegular size={28}/>
        <strong>{records.length ? '没有匹配的日志' : '暂无日志'}</strong>
        {!records.length && <code>context.log.info("hello")</code>}
      </div>}
    <div className="es-status"><span>显示 {visible.length} 条</span><span>最近 {logLimit} 条 · 内存</span></div>
    {confirmation && <ui.Modal open className="es-modal" title="清空全部日志？" closeLabel="关闭" onClose={() => confirm(false)}
      footer={<><ui.Button variant="ghost" onClick={() => confirm(false)}>取消</ui.Button>
        <ui.Button variant="primary" className="es-delete" onClick={() => void clear()}>确认清空</ui.Button></>}>
      所有工作区的调试日志都将被清空。
    </ui.Modal>}
  </section>
}
