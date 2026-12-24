import {React} from '../platform/native.js'
import {call} from '../platform/host.js'
import {cleared,file,tree,type Hook,type Workspace} from '../../shared/protocol.js'
import {validateSettings,samples,checkReport,type Report,type Schema} from '../../shared/studio.js'
import {examples} from '../../shared/templates.js'
import {manage,status,useTask,type Props} from './common.js'

type Panel=Props & {ws:Workspace}
export function Checks(props:Panel){
  const {studio,ws,tab,id,close}=props, task=useTask()
  const [hook,select]=React.useState(ws.hooks.find(h=>h.enabled)?.id??'')
  const h=ws.hooks.find(item=>item.id===hook)
  const [report,set]=React.useState<Report>(),[draft,edit]=React.useState(''),[rev,version]=React.useState('new')
  const [info,update]=React.useState<import('zod').z.infer<typeof status>>()
  const [note,tell]=React.useState('')
  const testing=tab==='试运行', settings=tab==='配置'
  const dirty=studio.projectFor(id)?.tabs.some(t=>t.dirty)
  const exec=(action:'check'|'test'|'verify'|'doctor'|'diagnose',init=false)=>task.run(async signal=>{
    set(undefined);tell('')
    const stored=await manage({action:'status',id},status,signal);update(stored)
    if(init&&testing){
      const path='tests/events.json'
      if((await call({op:'tree',id},tree,signal)).some(f=>f.path===path)){
        const f=await call({op:'read',id,path},file,signal);version(f.revision);edit(f.text)
      }else if(h)edit(JSON.stringify(examples(h),null,2))
      return
    }
    const cases=testing?samples.parse(JSON.parse(draft)):undefined
    const r=await manage({action,id,cases},checkReport,signal);set(r)
    if(r.status==='passed')update(await manage({action:'status',id},status,signal))
  })
  React.useEffect(()=>{exec(settings?'diagnose':'check',true)},[id,tab])
  const save=()=>task.run(async signal=>{
    const path='tests/events.json',text=JSON.stringify(samples.parse(JSON.parse(draft)),null,2)+'\n'
    const f=await call({op:'manage',data:{action:'saveCases',id,text,revision:rev}},file,signal)
    version(f.revision);tell('已保存为工作区验收用例');edit(text)
  })
  const canRepair=report?.issues.some(i=>['E_ENTRY_MISSING','E_BINDINGS'].includes(i.code))
  const [confirm,ask]=React.useState(false)
  return <>
    <h3>{ws.name} · {tab}</h3>
    {info&&<div className="es-badges"><span>源码 {info.source.slice(0,8)}</span><span>SDK {info.sdk.slice(0,8)}</span><span>已验证 {info.verified?.slice(0,8)??'—'}</span><span>运行中 {info.active?.slice(0,8)??'—'}</span>{info.active&&info.active!==info.source&&<b>运行中的版本早于当前编辑，请重新开启</b>}</div>}
    {dirty&&<p className="es-issue">有未保存的草稿，以下结果只针对磁盘版本。请先保存再验收。</p>}
    {(settings||testing)&&<label>选择 Hook<select value={hook} onChange={e=>select(e.target.value)}><option value="">选择入口</option>{ws.hooks.map(h=><option key={h.id} value={h.id}>{h.name} · {h.event}</option>)}</select></label>}
    {testing&&<>
      <p>使用模拟会话，按顺序执行。可编辑 event、sessionId 和 expect。通过 hook 指定入口；同一会话共享模拟变量。</p>
      <div className="es-tools-row"><button disabled={!h} onClick={()=>h&&edit(JSON.stringify(examples(h),null,2))}>生成基础用例</button>
        {h?.event==='usage.requestRecorded'&&<button onClick={()=>edit(JSON.stringify(examples(h,true),null,2))}>缓存告警边界序列</button>}
        <button onClick={save} disabled={task.busy||dirty}>保存为验收用例</button></div>
      <textarea rows={9} spellCheck={false} aria-label="事件序列 JSON" value={draft} onChange={e=>{edit(e.target.value);set(undefined)}}/>
    </>}
    {settings&&h&&report&&<Configuration key={h.id} {...props} h={h} fields={report.config[h.id]??{}}/>}
    {!settings&&<div className="es-tools-row">
      {testing?<button disabled={task.busy} onClick={()=>exec('test')}>运行模拟序列</button>:<><button disabled={task.busy} onClick={()=>exec('check')}>重新检查</button><button disabled={task.busy} onClick={()=>exec('doctor')}>诊断配置</button></>}
      <button className="primary" disabled={dirty||task.busy} onClick={()=>exec('verify')}>完整验收</button>
      {!testing&&!ws.enabled&&<button disabled={dirty||task.busy||!!report?.issues.length} onClick={()=>task.run(async()=>{await studio.change({op:'workspace',id,enabled:true});const item=studio.catalog.find(w=>w.id===id);if(!item?.enabled)throw Error(item?.reason??'开启失败');close()})}>开启工作区</button>}
    </div>}
    {task.busy&&<p role="status">正在检查，请稍候…</p>}{task.error&&<p role="alert">{task.error}</p>}{note&&<p>{note}</p>}
    {report&&<>
      <h4>{{passed:'验收通过',failed:'检查失败',untested:'未测试或缺少断言',simulated:'模拟结束',checked:'检查完成',compiled:'编译通过'}[report.status]} · 版本 {report.revision.slice(0,8)}</h4>
      <div className="es-badges"><span>入口 {report.checked}</span><span>已编译 {report.compiled}</span><span>已加载 {report.loaded}</span><span>用例 {report.tests}</span><span>断言 {report.assertions}</span></div>
      {report.omitted.length>0&&<p>缺少断言：{report.omitted.join('、')}</p>}
      {report.issues.map((i,n)=><div className="es-card" key={n}><strong>{i.code}</strong> {i.message}
        {i.entry&&i.code!=='E_ENTRY_MISSING'&&<button onClick={()=>{const path=i.entry!;studio.choose(id);studio.jump={path,line:i.line??1,column:i.column??1};close();void studio.tabs.open(path)}}>定位到 {i.entry}</button>}</div>)}
      {canRepair&&<div className="es-tools-row">{confirm?<><span>将备份后解除不存在的入口、重建绑定声明并关闭工作区。</span><button onClick={()=>task.run(async signal=>{await manage({action:'repair',id,expected:ws.revision!,fingerprint:report.revision},cleared,signal);await studio.load();ask(false);set(undefined);tell('修复完成，请重新检查')})}>确认修复</button></>:<button disabled={dirty} onClick={()=>ask(true)}>修复绑定</button>}</div>}
      {report.results.map((r,i)=><details key={i} open={report.results.length===1}><summary>#{i+1} {r.hook} · {r.ms} ms · {r.effects.length} 项效果</summary><pre>{JSON.stringify(r,null,2)}</pre></details>)}
    </>}
  </>
}

function Configuration({studio,ws,id,h,fields,close}:Panel&{h:Hook;fields:Schema}){
  const task=useTask()
  const [rules,set]=React.useState(h.rules??{sessions:[],projects:[],presets:[],providers:[],models:[],humanOnly:false,excludeAgents:false,failLimit:0})
  const [settings,edit]=React.useState(h.settings??{})
  const lists={sessions:'会话 ID',projects:'DSH 工作区 ID',presets:'预设 ID',providers:'模型服务方',models:'模型 ID'} as const
  return <section className="es-card"><h4>脚本参数</h4>
    {Object.entries(fields).map(([key,f])=><label key={key}>{f.title} {f.type==='number'&&f.unit}
      {f.type==='boolean'?<input type="checkbox" checked={Boolean(settings[key]??f.default)} onChange={e=>edit({...settings,[key]:e.target.checked})}/>:<input type={f.type==='number'?'number':'text'} min={f.type==='number'?f.min:undefined} max={f.type==='number'?f.max:undefined} value={String(settings[key]??f.default)} onChange={e=>edit({...settings,[key]:f.type==='number'?Number(e.target.value):e.target.value})}/>}</label>)}
    {!Object.keys(fields).length&&<p>未发现可用的静态 config 声明。</p>}
    <button onClick={()=>edit({})}>恢复参数默认值</button>
    <h4>生效范围 · 留空表示全部，多个值用英文逗号分隔</h4>
    {(Object.keys(lists) as (keyof typeof lists)[]).map(k=><label key={k}>{lists[k]}<input defaultValue={rules[k].join(',')} onChange={e=>set({...rules,[k]:e.target.value.split(',').map(x=>x.trim()).filter(Boolean)})}/></label>)}
    <label>排除子代理<input type="checkbox" checked={rules.excludeAgents} onChange={e=>set({...rules,excludeAgents:e.target.checked})}/></label>
    <label>仅用户驱动<input type="checkbox" checked={rules.humanOnly} onChange={e=>set({...rules,humanOnly:e.target.checked})}/></label>
    <label>连续异常后停用次数（0 关闭）<input type="number" min={0} max={100} value={rules.failLimit} onChange={e=>set({...rules,failLimit:Number(e.target.value)})}/></label>
    <button className="primary" disabled={task.busy} onClick={()=>task.run(async()=>{validateSettings(fields,settings);await studio.change({op:'edit',id,hookId:h.id,name:h.name,event:h.event,commandName:h.commandName,expected:ws.revision,rules,settings});close()})}>保存配置并停用待检查</button>
    {task.error&&<p role="alert">{task.error}</p>}
  </section>
}
