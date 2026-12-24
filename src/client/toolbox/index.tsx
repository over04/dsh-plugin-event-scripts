import {React} from '../platform/native.js'
import type {Studio} from '../state/studio.js'
import {tabs} from './common.js'
import {Checks} from './verify.js'
import {Bin,History,Projects} from './manage.js'
import {Observe} from './observe.js'

export function Toolbox({studio}:{studio:Studio}){
  const {tab,id}=studio.tool!
  const ws=studio.catalog.find(w=>w.id===id),close=()=>studio.closeTool()
  const props={studio,tab,id,close}
  return <section className="es-tools" aria-label="事件脚本工具箱">
    <aside><select value={ws?.id??''} aria-label="工具箱工作区" onChange={e=>studio.openTool(tab,e.target.value)}>
      {!ws&&<option value="">选择工作区</option>}{studio.catalog.map(w=><option key={w.id} value={w.id}>{w.name}</option>)}</select>
      {tabs.map(t=><button key={t} aria-pressed={t===tab} onClick={()=>studio.openTool(t,id)}>{t}</button>)}
      <button onClick={close}>返回工作台</button>
    </aside>
    <article key={id+tab}>{tab==='回收站'?<Bin {...props}/>:tab==='管理'?<Projects {...props} ws={ws}/>:
      ['变量','运行统计','执行链','日志设置'].includes(tab)?<Observe {...props}/>:!ws?<p>请选择脚本工作区，或在「管理」中导入工作区。</p>:
      tab==='历史'?<History {...props} ws={ws}/>:<Checks {...props} ws={ws}/>}</article>
  </section>
}
