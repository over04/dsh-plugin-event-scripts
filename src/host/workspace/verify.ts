import {randomUUID} from 'node:crypto'
import {isDeepStrictEqual} from 'node:util'
import {z} from 'zod'
import {canSubmit,events} from '../../shared/events.js'
import {evaluateVariable,variableKey} from '../../shared/variables.js'
import {problem,type Hook,type Workspace} from '../../shared/protocol.js'
import {samples,validateSettings,type Report,type Sample,type RequestData} from '../../shared/studio.js'
import {runProcess,type ProcessSandbox} from '../isolation/process.js'
import {compileProject} from '../isolation/worker.js'
import {message} from '../runtime/execute.js'
import {rpc} from '../runtime/storage.js'
import {record,str} from '../platform/records.js'
import {usageOf} from '../platform/usage.js'
import {checks} from './preflight.js'
import {audit,fingerprint,guardFiles} from './audit.js'
import {sdkRevision} from './archive.js'
import type {Store} from './store.js'

type Options=Extract<RequestData,{action:'check'|'verify'|'test'|'diagnose'|'compile'|'doctor'}>
type Result=Report['results'][number]
const json=z.json()
class Trial {
  private state=new Map<string,unknown>()
  constructor(private sandbox:ProcessSandbox|undefined,private ws:Workspace,private signal:AbortSignal){}
  async run(h:Hook,code:string,settings:Record<string,string|boolean|number>,sample?:Sample){
    const type=h.event, start=Date.now(), fields=events[type].fields
    if(sample?.event.type && sample.event.type!==type)throw Error('模拟事件与绑定不符')
    const input=sample?.event??{}, sid=str(input.sessionId)||'demo'
    const event:Record<string,unknown>={sessionId:sid,turn:1,step:1,text:'',mode:'queue',source:'enter',submissionId:randomUUID(),attachmentCount:0,
      messageId:'demo',projectId:'demo',workspaceId:this.ws.id,attemptId:'demo',rawInput:'',name:h.commandName??h.name,...input,type,timestamp:start}
    for(const field of fields.split('; ')){const [key,t]=field.split(':');if(!key.endsWith('?')&&!(key in event))event[key]=t.includes('[]')?[]:t==='number'?1:t==='boolean'?false:'demo'}
    const usage={...usageOf(null),...record(input.usage)}
    if(fields.includes('usage:Usage'))event.usage=usage
    const workspace={...this.ws,root:'.'},effects:Result['effects']=[]
    const result:Result={hook:h.name,effects,ms:0}
    const vars=new Map<string,unknown>()
    await runProcess<void>(this.sandbox,{code,loadOnly:!sample,event,snapshot:{
      id:randomUUID(),root_id:'simulation',deadline_ms:start+15000,settings,type,hook:h,workspace,target:workspace,providers:[],model:null,commands:[],
      project:{id:'demo',path:'.',members:[sid],name:'模拟项目'},parts:[str(event.text)],canSend:canSubmit(type),writable:canSubmit(type),
      history:{usage,limit:null,messages:[],turns:[{number:Number(event.turn),usage,steps:[{number:Number(event.step),model:null,usage,attempts:[{id:str(event.attemptId),usage}]}]}]},
    }},this.signal,(value,reply)=>{
      const msg=message.parse(value)
      if(msg.kind==='exception'||msg.kind==='failure')throw Error(msg.text)
      if(msg.kind==='result'){
        if(msg.value!==undefined)result.value=json.parse(msg.value)
        if(msg.plan!==undefined)result.plan=json.parse(msg.plan)
        if(sample&&canSubmit(type)&&msg.value!==null){
          const v=record(msg.value)
          if(type==='command.invoked'? v.kind!=='error'||!str(v.text):v.type!==type||typeof v.text!=='string'||(type!=='prompt.beforeSend'&&!['queue','steer'].includes(str(v.mode))))throw Error('返回值不符合 '+type+' 约定')
        }
        return {result:undefined}
      }
      if(!sample)throw Error('加载阶段不允许副作用')
      if(msg.kind!=='rpc'){effects.push(json.parse(msg));return}
      const op=rpc.parse(JSON.parse(msg.body));let answer:unknown
      if(op.op==='variable'){
        const key=variableKey(op,'test',this.ws.id,sid),change=evaluateVariable(op,this.state.get(key))
        if(change.remove)this.state.delete(key)
        if(change.write!==undefined)this.state.set(key,change.write)
        answer=change.result;vars.set(op.namespace+'.'+op.key,this.state.get(key)??op.initial)
        if(change.remove||change.write!==undefined)effects.push(json.parse({kind:'variable',scope:op.scope,key:op.key,namespace:op.namespace,value:change.write??null}))
      }else if(op.op==='read'||op.op==='list')throw Error('模拟不能读取真实目录')
      else {
        const key=JSON.stringify([h.id,op.owner,op.owner==='session'?sid:null,op.kind,op.key])
        if(op.op==='get')answer=this.state.get(key)??null
        else if(op.op==='has')answer=this.state.has(key)
        else if(op.op==='delete')answer=this.state.delete(key)
        else if(op.op==='set'){answer={key:op.key,value:op.value,version:randomUUID()};this.state.set(key,answer)}
      }
      reply({seq:msg.seq,body:JSON.stringify({result:answer})})
    })
    result.ms=Date.now()-start
    const expected=sample?.expect
    if(expected){
      if(expected.notifications!==undefined&&effects.filter(x=>record(x).kind==='notify').length!==expected.notifications)throw Error('通知数量与预期不符：期望 '+expected.notifications)
      if(expected.blocked!==undefined&&(result.value===null)!==expected.blocked)throw Error('拦截状态不符')
      if(expected.text!==undefined&&record(result.value).text!==expected.text)throw Error('返回文本不符')
      if(expected.log!==undefined&&!effects.some(x=>record(x).kind==='log'&&str(record(x).text).includes(expected.log!)))throw Error('缺少预期日志')
      for(const [key,value] of Object.entries(expected.variable??{}))if(!isDeepStrictEqual(vars.get(key),value))throw Error('变量断言失败：'+key)
    }
    return result
  }
}

export async function verify(store:Store,c:Options,sandbox:ProcessSandbox|undefined,signal:AbortSignal){
  const snapshot=store.inspect(c.id),ws=store.list().find(w=>w.id===c.id)!
  const disk=store.disk, root=await disk.base(c.id)
  const guard=await guardFiles(root,AbortSignal.any([signal,AbortSignal.timeout(105000),store.signal]))
  const hooks=ws.hooks.filter(h=>h.enabled||(c.action==='diagnose'&&c.path===h.entry))
  const report:Report={status:'failed',sdk:sdkRevision,revision:'',checked:hooks.length,compiled:0,loaded:0,tests:0,assertions:0,issues:[],results:[],config:{},omitted:[]}
  try{
    report.revision=await fingerprint(disk,snapshot)
    report.issues=await audit(disk,snapshot)
    if(c.action==='doctor'){guard.active.throwIfAborted();if(!report.issues.length)report.status='checked';return report}
    const result=checks.parse(await compileProject(root,hooks,guard.active))
    for(const f of result.failures){
      const where=/^(.+?):(\d+):(\d+) · /.exec(f.error)
      report.issues.push({code:'E_COMPILE',message:f.error,hookId:f.id,entry:where?.[1]??hooks.find(h=>h.id===f.id)?.entry,...(where?{line:+where[2],column:+where[3]}:{})})
    }
    for(const v of result.verified)report.config[v.id]=v.config
    report.compiled=result.verified.length
    if(report.issues.length)return report
    if(c.action==='verify'||c.action==='test'){
      const trial=new Trial(sandbox,ws,guard.active)
      const compiled=new Map(result.verified.map(m=>[m.id,m]))
      const run=(h:Hook,sample?:Sample)=>{const m=compiled.get(h.id)!;return trial.run(h,m.code,validateSettings(m.config,h.settings),sample)}
      for(const h of hooks){
        try{await run(h);report.loaded++}catch(e){report.issues.push({code:'E_LOAD',message:problem(e),entry:h.entry,hookId:h.id})}
      }
      if(report.issues.length)return report
      const stored=async()=>{
        const path='tests/events.json'
        if(!(await disk.tree(c.id)).some(f=>f.path===path))return []
        return samples.parse(JSON.parse((await disk.read(c.id,path)).text))
      }
      const cases=c.cases??await stored(), covered=new Set<string>()
      for(const [i,sample] of cases.entries()){
        const matches=hooks.filter(h=>sample.hook?h.id===sample.hook||h.name===sample.hook||h.entry===sample.hook: c.hookId?h.id===c.hookId:!sample.event.type||h.event===sample.event.type)
        if(matches.length!==1)throw Error(`用例 ${i+1} 需要唯一且已勾选的 Hook`)
        const h=matches[0]
        try{
          report.results.push(await run(h,sample));report.tests++
          const n=Object.keys(sample.expect??{}).filter(k=>k!=='variable').length+Object.keys(sample.expect?.variable??{}).length
          if(n){report.assertions+=n;covered.add(h.id)}
          if(JSON.stringify(report.results).length>2000000)throw Error('模拟输出过多，请缩小用例')
        }catch(e){report.issues.push({code:'E_TEST',entry:h.entry,hookId:h.id,message:`用例 ${i+1}：${problem(e)}`});break}
      }
      report.omitted=hooks.filter(h=>!covered.has(h.id)).map(h=>h.entry)
    }
    guard.active.throwIfAborted()
    if(ws.revision!==store.list().find(w=>w.id===c.id)?.revision||report.revision!==await fingerprint(disk,snapshot)||(await audit(disk,snapshot)).length)throw Error('验收期间工作区已改变，请重新执行')
    guard.active.throwIfAborted()
    if(!report.issues.length){
      report.status=c.action==='verify'?(report.omitted.length?'untested':'passed'):c.action==='test'?(report.tests?'simulated':'untested'):c.action==='compile'?'compiled':'checked'
      if(report.status==='passed'){await store.markVerified(c.id,report.revision)}
    }
  }catch(e){report.status='failed';report.issues.push({code:'E_VERIFY',message:problem(e)})}finally{guard.close()}
  return report
}
