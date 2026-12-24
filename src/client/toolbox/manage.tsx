import {z} from 'zod'
import {React} from '../platform/native.js'
import {workspace,changeResult,cleared,type Workspace} from '../../shared/protocol.js'
import {bundle,type Bundle} from '../../shared/studio.js'
import {download,manage,stamp,useTask,type Props} from './common.js'

const preview=z.object({variables:z.number(),hooks:z.number(),files:z.number(),commands:z.number()})
const bin=z.object({days:z.number(),items:z.array(z.object({workspace,time:z.number()}))})
const history=z.array(z.object({time:z.number(),reason:z.string(),version:z.string()}))
export function Projects({studio,id,close,ws}:Props&{ws?:Workspace}){
  const task=useTask(),expected=ws?.revision??''
  const [label,edit]=React.useState(ws?.labels??{group:'',favorite:false,tags:[] as string[],color:'#6489bd',icon:''})
  const [name,rename]=React.useState(ws?ws.name+' 副本':'')
  const [pack,load]=React.useState<Bundle>()
  const [info,set]=React.useState<z.infer<typeof preview>>()
  const [confirm,ask]=React.useState(studio.tool?.intent==='删除'||ws?.pending==='删除')
  React.useEffect(()=>{if(ws)task.run(async s=>set(await manage({action:'preview',id},preview,s)))},[id])
  const dirty=studio.projectFor(id)?.tabs.filter(t=>t.dirty||t.saving)??[]
  const finish=async(target?:string)=>{await studio.load();if(target)studio.choose(target);close()}
  const move=(to:number,hookId?:string)=>task.run(async s=>{await manage({action:'move',id,to,expected,hookId},cleared,s);await studio.load()})
  const index=studio.catalog.findIndex(w=>w.id===id)
  return <>
    <h3>{ws?.name??'工作区管理'}</h3>
    {task.error&&<p role="alert">{task.error}</p>}
    {ws&&<>
      <div className="es-badges"><span>{info?.hooks??ws.hooks.length} 个绑定</span><span>{info?.files??'…'} 个可见文件</span><span>{info?.commands??'…'} 个命令</span><span>{info?.variables??'…'} 个工作区变量</span><span>{ws.enabled?'已开启':ws.reason||'已关闭'}</span></div>
      {confirm?<section className="es-card"><h4>删除工作区「{ws.name}」？</h4><p>将停止运行、注销命令并把整个目录移入回收站。会话与全局变量保留。</p>
        {dirty.length>0&&<p role="alert">请先保存或关闭：{dirty.map(t=>t.path).join('、')}</p>}
        <button onClick={()=>ask(false)}>取消</button> <button className="danger" disabled={!!dirty.length||task.busy||!info} onClick={()=>task.run(async s=>{await manage({action:'trash',id,expected},cleared,s);studio.forget(id);await finish()})}>移入回收站</button></section>
        :<div className="es-tools-row"><button className="danger" onClick={()=>ask(true)}>删除工作区</button>
        <button disabled={task.busy} onClick={()=>task.run(async s=>download(ws.name+'.dsh-script',await manage({action:'export',id},bundle,s)))}>导出工作区</button>
        <button disabled={index<=0} onClick={()=>move(index-1)}>前移</button><button disabled={index===studio.catalog.length-1} onClick={()=>move(index+1)}>后移</button></div>}
      {ws.pending&&<div className="es-tools-row">待确认：{ws.pending}<button onClick={()=>task.run(async s=>{await manage({action:'dismiss',id,expected},cleared,s);await studio.load();ask(false)})}>忽略请求</button></div>}
      <section className="es-card"><h4>标记与分组</h4>
      <label>收藏<input type="checkbox" checked={label.favorite} onChange={e=>edit({...label,favorite:e.target.checked})}/></label>
      <label>分组<input value={label.group} onChange={e=>edit({...label,group:e.target.value})}/></label>
      <label>标签<input placeholder="英文逗号分隔" value={label.tags.join(',')} onChange={e=>edit({...label,tags:e.target.value.split(',')})}/></label>
      <label>图标<input placeholder="如 ⚡" maxLength={12} value={label.icon} onChange={e=>edit({...label,icon:e.target.value})}/></label>
      <label>颜色<input type="color" value={label.color} onChange={e=>edit({...label,color:e.target.value})}/></label>
      <button onClick={()=>task.run(async s=>{await manage({action:'label',id,expected,labels:{...label,tags:label.tags.filter(Boolean)}},cleared,s);await finish()})}>保存标记</button></section>
      <section className="es-card"><h4>Hook 顺序 · 调整后需重新开启</h4>
      {ws.hooks.map((h,i)=><div className="es-tools-row" key={h.id}><span>{i+1}. {h.name}</span><button disabled={!i} onClick={()=>move(i-1,h.id)}>上移</button><button disabled={i===ws.hooks.length-1} onClick={()=>move(i+1,h.id)}>下移</button></div>)}</section>
    </>}
    <section className="es-card"><h4>导入或复制 · 默认关闭，不复制变量值</h4>
    <label>导入脚本包<input type="file" accept=".dsh-script,.json" onChange={e=>{const f=e.target.files?.[0];load(undefined);if(f)task.run(async()=>{if(f.size>4194304)throw Error('脚本包超过 4 MiB');const b=bundle.parse(JSON.parse(await f.text()));load(b);rename(b.workspace.name)})}}/></label>
    {pack&&<details open><summary>{pack.workspace.hooks.map(h=>h.event).join(' · ')} · SDK {pack.sdk.slice(0,8)}</summary>{pack.files.map(f=><details key={f.path}><summary>{f.path}</summary><pre>{f.text}</pre></details>)}</details>}
    <label>新名称<input value={name} onChange={e=>rename(e.target.value)}/></label>
    <div className="es-tools-row">{pack?<button disabled={task.busy} onClick={()=>task.run(async s=>finish((await manage({action:'import',name,bundle:pack},changeResult,s)).id))}>确认导入</button>:ws&&[false,true].map(experiment=><button key={String(experiment)} disabled={task.busy} onClick={()=>task.run(async s=>finish((await manage({action:'duplicate',name,id,experiment},changeResult,s)).id))}>{experiment?'复制为实验副本':'复制工作区'}</button>)}</div>
    </section>
  </>
}
export function Bin({studio,close}:Props){
  const [data,set]=React.useState<z.infer<typeof bin>>(),[remove,ask]=React.useState(''),[names,rename]=React.useState<Record<string,string>>({})
  const task=useTask(),load=async(s:AbortSignal)=>set(await manage({action:'bin'},bin,s))
  React.useEffect(()=>task.run(load),[])
  return <><h3>回收站 · 恢复后默认关闭</h3>{task.error&&<p role="alert">{task.error}</p>}
    {data&&<label>自动清理<select value={data.days} onChange={e=>{const days=Number(e.target.value);task.run(async s=>set(await manage({action:'retention',days},bin,s)))}}>{[0,7,30,90].map(n=><option value={n} key={n}>{n?n+' 天':'永不'}</option>)}</select></label>}
    {data&&!data.items.length&&<p>回收站为空</p>}
    {data?.items.map(({workspace:w,time})=><section className="es-card" key={w.id}><h4>{w.name} · {stamp(time)} · {w.hooks.length} 个 Hook</h4>
      <label>恢复名称<input value={names[w.id]??w.name} onChange={e=>rename({...names,[w.id]:e.target.value})}/></label>
      <div className="es-tools-row"><button disabled={task.busy} onClick={()=>task.run(async s=>{await manage({action:'recover',id:w.id,name:names[w.id]??w.name},changeResult,s);await studio.load();studio.choose(w.id);close()})}>恢复</button>
      {remove===w.id?<><span>将删除源码、历史、专属变量。不可撤销。</span><button onClick={()=>ask('')}>取消</button><button className="danger" onClick={()=>task.run(async s=>{await manage({action:'purge',id:w.id},cleared,s);await load(s)})}>确认永久删除</button></>:<button className="danger" onClick={()=>ask(w.id)}>永久删除</button>}</div>
    </section>)}</>
}
export function History({id,studio,ws,close}:Props&{ws:Workspace}){
  const task=useTask(),[items,set]=React.useState<z.infer<typeof history>>([]),[diff,show]=React.useState<{version:string;text:string}>()
  React.useEffect(()=>task.run(async s=>set(await manage({action:'history',id},history,s))),[id])
  const compare=(version:string)=>task.run(async s=>{
    const [past,now]=await Promise.all([manage({action:'snapshot',id,version},bundle,s),manage({action:'export',id},bundle,s)])
    const map=(p:Bundle)=>new Map([...p.files,{path:'Hook 绑定',text:JSON.stringify(p.workspace.hooks,null,2)}].map(f=>[f.path,f.text]))
    const prev=map(past),current=map(now)
    const lines=[...new Set([...prev.keys(),...current.keys()])].filter(p=>prev.get(p)!==current.get(p)).map(p=>[p,'− 当前',current.get(p)??'不存在','+ 恢复后',prev.get(p)??'不存在'].join('\n'))
    show({version,text:lines.join('\n\n')||'没有变化'})
  })
  return <><h3>{ws.name} · 最近 20 个快照</h3>{task.error&&<p role="alert">{task.error}</p>}
    {!items.length&&<p>暂无快照</p>}{items.map(r=><div key={r.version} className="es-card"><div className="es-tools-row">{stamp(r.time)} · {r.reason} <button disabled={task.busy} onClick={()=>compare(r.version)}>查看差异</button></div>
      {diff?.version===r.version&&<><pre>{diff.text}</pre><button disabled={task.busy||studio.projectFor(id)?.tabs.some(t=>t.dirty)} onClick={()=>task.run(async s=>{await manage({action:'rollback',id,version:r.version,expected:ws.revision!},cleared,s);await studio.load();close()})}>备份当前版本并恢复源码及绑定</button></>}</div>)}</>
}
