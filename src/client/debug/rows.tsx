import { React } from '../platform/native.js'
import { events, type LogRecord } from '../../shared/protocol.js'
import { ui } from '../platform/native.js'
import type { Studio } from '../state/studio.js'
import { noSession, unassigned, useFilterIndex } from './directory.js'

export const sources = {script:'脚本日志',runtime:'运行错误',compile:'编译错误'}
export const levels = {info:'信息',warn:'警告',error:'错误'}

type FilterIndex = ReturnType<typeof useFilterIndex>
export type Filters = Studio['filters']

function originOf(item:LogRecord, index:FilterIndex) {
  const session = index.session.get(item.sessionId ?? noSession)
  const workspaceId = session?.parent ?? unassigned
  const dsh = index.dsh.get(workspaceId)?.label ?? '未归属工作区'
  const title = session?.label ?? item.sessionId ?? '无会话'
  return {workspaceId,dsh,title}
}

export function LogDetails({item,index,studio,close,update}: {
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
          studio.debug = false; studio.choose(item.workspaceId); void studio.tabs.open(entry)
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

export function LogRow({item,index,selected,select}: {item:LogRecord; index:FilterIndex; selected:boolean; select():void}) {
  const date = new Date(item.time)
  const {dsh,title} = originOf(item,index)
  return <li className="es-log" data-level={item.level}>
    <button type="button" className="es-log-line" aria-expanded={selected} onClick={select}>
      <time title={date.toLocaleString()}>{date.toTimeString().slice(0,8)}<span>.{String(date.getMilliseconds()).padStart(3,'0')}</span></time>
      <span className="es-level">{levels[item.level]}</span>
      <span className="es-log-name" title={`${item.workspace} / ${item.hook}`}>{item.hook}</span>
      <span className="es-log-event" title={events[item.event].label}>{item.event}</span>
      <span className="es-session" title={`${dsh} / ${title}`}>{title}</span>
      <span className="es-log-text">{item.repeats&&`×${item.repeats} `}{item.text}</span>
    </button>
  </li>
}
