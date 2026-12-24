import {z} from 'zod'
import {cleared,logRecord} from '../../shared/protocol.js'
import {React} from '../platform/native.js'
import {download,manage,stamp,useTask,type Props} from './common.js'

const vars=z.array(z.object({key:z.string(),version:z.string(),scope:z.string(),namespace:z.string(),owner:z.string(),name:z.string(),value:z.json(),bytes:z.number(),initial:z.json().optional(),writers:z.array(z.string()).optional(),conflict:z.boolean().optional()}))
const row=z.object({time:z.number(),ms:z.number(),workspace:z.string(),hook:z.string(),event:z.string(),root:z.string(),run:z.string(),result:z.string(),build:z.string().optional()})
const metrics=z.object({pending:z.number(),dropped:z.number(),maxWait:z.number(),trace:z.array(row),stats:z.array(z.object({last:row,calls:z.number(),failures:z.number(),mean:z.number(),p95:z.number()}))})
const logging=z.object({errors:z.array(logRecord),minutes:z.number().optional(),until:z.number(),limit:z.number(),overflow:z.number()})
export function Observe({tab,studio}:Props){
  const task=useTask(),[items,set]=React.useState<z.infer<typeof vars>>([]),[info,update]=React.useState<z.infer<typeof metrics>>()
  const [settings,configure]=React.useState<z.infer<typeof logging>>(),[term,search]=React.useState(''),[selected,select]=React.useState<typeof items>([])
  const load=async(signal:AbortSignal)=>{
    if(tab==='变量')set(await manage({action:'variables'},vars,signal))
    else if(tab==='日志设置')configure(await manage({action:'settings'},logging,signal))
    else update(await manage({action:'metrics'},metrics,signal))
  }
  React.useEffect(()=>task.run(load),[tab])
  const matches=(v:unknown)=>JSON.stringify(v).toLowerCase().includes(term.trim().toLowerCase())
  return <><div className="es-tools-row"><h3>{tab}</h3><button onClick={()=>task.run(load)} disabled={task.busy}>刷新</button>
    {tab!=='日志设置'&&<input placeholder="搜索名称、ID 或事件" aria-label="筛选面板" value={term} onChange={e=>search(e.target.value)}/>}</div>
    {task.error&&<p role="alert">{task.error}</p>}
    {tab==='变量'&&<>
      <p>{items.length} 项持久变量 · {items.reduce((n,i)=>n+i.bytes,0)} 字节 · 默认值和使用者在本次运行访问后显示</p>
      {selected.length>0&&<div className="es-tools-row">确认清除 {selected.length} 项已保存值，恢复脚本声明的默认值？<button onClick={()=>select([])}>取消</button>
      <button className="danger" disabled={task.busy} onClick={()=>task.run(async s=>{await manage({action:'reset',entries:selected},cleared,s);select([]);await load(s)})}>确认清除</button></div>}
      {items.filter(matches).map(i=><div className="es-card" key={i.key}><strong>{i.scope} · {i.owner} / {i.namespace}.{i.name}</strong>
        <pre>{JSON.stringify(i.value)} · {i.bytes} B</pre>{i.conflict&&<p role="alert">同名变量默认值冲突</p>}
        {i.writers&&<p>默认 {JSON.stringify(i.initial)} · {i.writers.join('、')}</p>}
        <div className="es-tools-row"><button onClick={()=>select([i])}>重置变量</button><button onClick={()=>select(items.filter(x=>x.scope===i.scope&&x.owner===i.owner&&x.namespace===i.namespace))}>清空此作用域下的命名空间</button></div></div>)}
    </>}
    {settings&&<><p>已淘汰 {settings.overflow} 条 · {settings.until>Date.now()?'持久记录至 '+stamp(settings.until):'仅保存在内存'}</p>
      <label>日志条数上限<input type="number" value={settings.limit} min={100} max={5000} onChange={e=>configure({...settings,limit:+e.target.value})}/></label>
      <label>临时持久化（分钟，0 关闭）<input type="number" min={0} max={1440} value={settings.minutes??0} onChange={e=>configure({...settings,minutes:+e.target.value})}/></label>
      <p>仅在指定期限内保存调试记录，最多 24 小时。关闭后删除持久副本。</p>
      <button onClick={()=>task.run(async s=>{configure(await manage({action:'logging',limit:settings.limit,minutes:settings.minutes??0},logging,s));studio.notify('日志设置已更新',true)})}>保存设置</button>
      <details><summary>独立保留的近期错误（{settings.errors.length} / 100）</summary>{settings.errors.map(e=><p key={e.seq}>{stamp(e.time)} · {e.workspace} / {e.hook} · {e.text}</p>)}</details></>}
    {info&&<><div className="es-badges"><span>积压 {info.pending}</span><span>跳过 {info.dropped}</span><span>最长等待 {info.maxWait} ms</span></div>
      {tab==='运行统计'?<>{info.stats.filter(matches).map(({last,calls,failures,mean,p95})=><div className="es-card" key={last.run}><strong>{last.workspace} / {last.hook}</strong>
        <p>{calls} 次调用 · {failures} 次异常 · 平均 {mean} ms · P95 {p95} ms {p95>500&&' · 耗时较高'}</p><small>最近 {stamp(last.time)} · {last.result}</small></div>)}</>
      :<><button onClick={()=>download('执行链.json',info.trace.filter(matches))}>导出筛选结果</button>
        {info.trace.filter(matches).map((r,i)=><div className="es-card" key={r.run||i}><div className="es-tools-row"><b>{r.workspace} / {r.hook}</b> {r.event} · {r.result} · {r.ms} ms <button onClick={()=>search(r.root)}>同一执行链</button></div>
          <small>{stamp(r.time)} · 构建 {r.build?.slice(0,8)??'—'} · 执行 {r.run}</small></div>)}</>}
      {!info.trace.length&&<p>暂无执行记录。先检查工作区总开关、Hook 勾选及作用范围。</p>}</>}
  </>
}
