import {z} from 'zod'
import {join} from 'node:path'
import {readText} from '../workspace/files.js'
import {canSubmit,eventNames,events} from '../../shared/events.js'
import {command} from '../../shared/protocol.js'
import {samples} from '../../shared/studio.js'
import type {Store} from '../workspace/store.js'
import type {Runtime} from '../runtime/dispatch.js'
import {change,manage} from '../operations.js'
import {sdkRevision} from '../workspace/archive.js'

const actions=['list','info','status','events','describe','sdk','create','rename','duplicate','export','delete','add','bind','edit','unbind','tree','read','save','doctor','repair','check','compile','test','verify'] as const
const text=z.string().optional()
const input=z.strictObject({action:z.enum(actions),workspace:text,hook:text,'hook-id':z.uuid().optional(),name:text,event:text,file:text,search:text,command:text,enabled:z.enum(['true','false']).optional(),expected:text,revision:text,text,cases:samples.optional(),template:text})
export const parameters={
  type:'object',
  properties:{
    action:{type:'string',enum:actions},
    ...Object.fromEntries(Object.keys(input.shape).filter(k=>!['action','cases'].includes(k)).map(k=>[k,{type:'string'}])),
    cases:{type:'string',description:'JSON 数组文本，包含 event、expect、可选 hook'},
  },
  required:['action'],additionalProperties:false,
}

export function actionsFor(store:Store,runtime:Runtime){
  return async (arg:unknown,signal:AbortSignal=store.signal)=>{
    await store.ready;signal.throwIfAborted();store.signal.throwIfAborted()
    const a=input.parse(arg),op=a.action
    const sdk=join(store.disk.root,'node_modules/dsh-event-scripts/index.d.ts')
    if(op==='sdk'){const source=await readText(sdk);return {sdk,revision:sdkRevision,source:a.search?source.split('\n').filter(s=>s.includes(a.search!)).join('\n'):source}}
    if(op==='events'||op==='describe'){
      if(op==='describe'&&!a.event)throw Error('请指定事件名')
      const list=eventNames.filter(k=>(!a.event||a.event===k)&&(!a.search||(k+' '+events[k].label+' '+events[k].fields).toLowerCase().includes(a.search.toLowerCase())))
      if(op==='describe'&&!list.length)throw Error('当前 SDK 不支持该事件。请说明能力缺口，停止探索。')
      return {sdk:sdkRevision,events:list.map(k=>op==='events'?{event:k,label:events[k].label}:{event:k,...events[k],notify:true,variables:true,submit:canSubmit(k),granularity:k==='usage.stepRecorded'?'每步汇总，不含压缩':k==='usage.requestRecorded'?'每次请求（含重试和压缩）':events[k].depth})}
    }
    const all=store.list(),w=all.find(w=>w.name===a.workspace)
    if(op==='list'&&a.workspace===undefined)return {workspaces:all}
    if(!a.workspace)throw Error('请指定脚本工作区')
    const mutate=async (fields:object)=>{
      const c=command.parse(fields)
      switch(c.op){
        case 'create':case 'rename':case 'edit':case 'unlink':case 'add':case 'bind':{
          const r=await change(store,runtime,c),target=r.catalog.find(x=>x.id===r.id)!
          return {id:r.id,root:target.root,sdk,revision:target.revision,enabled:target.enabled,entry:r.entry&&join(target.root,r.entry),hook:target.hooks.find(h=>h.entry===r.entry||('hookId'in c&&h.id===c.hookId)),unbound:c.op==='unlink'?c.hookId:undefined}
        }
        default:throw Error('此操作仅可由用户执行')
      }
    }
    if(op==='create')return mutate({op,name:a.workspace})
    if(!w)throw Error('找不到指定工作区')
    const id=w.id,expected=a.expected??w.revision
    if(expected!==w.revision)throw Error('STALE_REVISION：请重新查看工作区')
    if(op==='list')return {workspaces:[w]}
    if(op==='info'||op==='status')return store.status(id)
    if(op==='rename')return mutate({op,id,expected,name:a.name})
    if(op==='delete'||op==='repair'){store.requests.set(id,op==='delete'?'删除':'修复');store.updates.publish();return {status:'pending',message:'请用户在工作台确认'+store.requests.get(id)}}
    if(op==='duplicate'||op==='export')return manage(store,runtime,{action:op,id,name:a.name},signal)
    if(op==='tree')return store.tree(id)
    if(op==='read'||op==='save'){
      if(!a.file)throw Error('缺少文件路径')
      if(op==='read')return store.read(id,a.file)
      if(!/^(?:src|tests)\//.test(a.file)||a.text===undefined||!a.revision)throw Error('仅允许保存 src 或 tests 内的文件，请指定 text、revision；新文件使用 new')
      if(a.revision==='new')return store.createSource(id,a.file,a.text)
      return store.save(id,a.file,a.revision,a.text)
    }
    if(['doctor','check','compile','test','verify'].includes(op))return manage(store,runtime,{action:op,id,cases:a.cases,hookId:a['hook-id']},signal)
    if(op==='add'||op==='bind')return mutate({op,id,expected,name:a.hook,event:a.event,filename:a.file,path:a.file,commandName:a.command,template:a.template})
    const matches=w.hooks.filter(h=>a['hook-id']?h.id===a['hook-id']:h.name===a.hook)
    if(matches.length!==1||!!a.hook===!!a['hook-id'])throw Error('请用 hook 或 hook-id 唯一定位 Hook')
    const h=matches[0]
    if(op==='unbind')return mutate({op:'unlink',id,expected,hookId:h.id})
    const event=a.event??h.event
    return mutate({op:'edit',id,expected,hookId:h.id,event,name:a.name??h.name,path:a.file,commandName:a.command??(event==='command.invoked'?h.commandName:undefined),enabled:a.enabled===undefined?undefined:a.enabled==='true'})
  }
}
