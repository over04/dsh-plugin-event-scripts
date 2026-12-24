import {test} from 'node:test'
import assert from 'node:assert/strict'
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
import {unlink,readFile,writeFile} from 'node:fs/promises'
import {join,resolve} from 'node:path'
import {host,bindSource} from '../fixtures/workspace.mjs'
import {input,submission} from '../fixtures/agent.mjs'

const cli=async(...args)=>JSON.parse((await promisify(execFile)(process.execPath,['skills/event-scripts/scripts/event-scripts.mjs','--action',...args])).stdout)
const manage=(h,action,args={})=>h.op('manage',{data:{id:h.id,action,...args}})
test('Skill 增删绑定立即推送，旧索引不会回写，重载仍一致',async t=>{
  const h=await host(t),s=(await h.notices('?stream=changes')).body.getReader()
  t.after(()=>s.cancel());await s.read()
  const w=['--workspace','新脚本']
  const created=await cli('create',...w);assert.ok(created.root)
  assert.match(new TextDecoder().decode((await s.read()).value),/refresh/)
  await cli('add',...w,'--hook','cache','--event','input.enter','--file','cache')
  const second=await cli('add',...w,'--hook','toast','--event','input.enter','--file','toast')
  const current=(await h.op('list')).find(w=>w.id===created.id);assert.equal(current.hooks.length,2)
  await h.enable(current.id)
  assert.ok((await cli('describe','--event','usage.requestRecorded')).events[0].notify)
  await cli('unbind',...w,'--hook','toast');await unlink(second.entry)
  await h.op('rename',{name:'其他改动'})
  assert.equal((await cli('list',...w)).workspaces[0].hooks.length,1)
  await assert.rejects(h.op('rename',{id:current.id,name:'冲突',expected:current.revision}),/STALE_REVISION/)
  assert.equal((await h.enable(current.id)).hooks.length,1)
  h.stop();h.mount();assert.equal((await h.op('list')).find(w=>w.id===created.id).hooks.length,1)
})
test('诊断绑定残留、修复、零测试及沙箱真实验收',async t=>{
  const h=await host(t)
  await bindSource(h,'input.enter','gate',[`ctx.get_client().notify('ok')`,`return event`])
  const bad=await h.add('input.enter','bad');await unlink(bad.absolutePath)
  const d=await manage(h,'doctor');assert.ok(d.issues.some(i=>i.code==='E_ENTRY_MISSING'))
  const [ws]=await h.op('list')
  const badProgram=await manage(h,'assist',{method:'lint',path:ws.hooks[0].entry,position:0,text:'const bad:number = true'})
  assert.ok(badProgram.issues.some(i=>i.message.includes('TS2322')))
  const cleanProgram=await manage(h,'assist',{method:'info',path:ws.hooks[0].entry,position:6,text:'const flag = true'})
  assert.match(cleanProgram.info,/flag/)
  await manage(h,'repair',{expected:ws.revision,fingerprint:d.revision})
  const empty=await manage(h,'verify');assert.equal(empty.status,'untested',JSON.stringify(empty))
  const tested=await manage(h,'verify',{cases:[{event:input,expect:{notifications:1,text:input.text,blocked:false}}]})
  assert.equal(tested.status,'passed',JSON.stringify(tested));assert.equal(tested.assertions,3)
  assert.equal((await h.op('list'))[0].enabled,false)
  const failed=await manage(h,'verify',{cases:[{event:input,expect:{notifications:0}}]})
  assert.equal(failed.status,'failed');assert.equal(failed.issues[0].code,'E_TEST')
  const [main]=ws.hooks;const f=await h.op('read',{path:main.entry})
  await h.op('save',{path:f.path,revision:f.revision,text:`throw Error('加载失败');export default async e=>e`})
  assert.equal((await manage(h,'verify')).issues[0].code,'E_LOAD')
})
test('删除取消构建，恢复默认关闭，复制、回滚和导入均隔离',async t=>{
  const h=await host(t);const f=await h.add('input.enter','demo',`return {...event,text:'ok'}`)
  const original=await h.enable();const pack=await manage(h,'export')
  const copy=await manage(h,'duplicate',{name:'副本',experiment:true});assert.notEqual(copy.id,h.id)
  assert.notEqual(copy.catalog.at(-1).hooks[0].id,original.hooks[0].id)
  await manage(h,'trash',{expected:original.revision});assert.equal((await h.op('compose',{event:submission()})).text,input.text)
  assert.equal((await manage(h,'bin')).items.length,1)
  await manage(h,'recover',{name:'恢复'});const restored=(await h.op('list')).find(w=>w.id===h.id)
  assert.equal(restored.enabled,false);assert.ok((await readFile(f.absolutePath,'utf8')).includes('ok'))
  await manage(h,'import',{name:'导入',bundle:pack})
  const version=(await manage(h,'history'))[0].version
  await writeFile(f.absolutePath,'export {}')
  await manage(h,'rollback',{version,expected:restored.revision})
  assert.ok((await readFile(f.absolutePath,'utf8')).includes('ok'))
  await manage(h,'trash',{expected:(await manage(h,'status')).workspace.revision});await manage(h,'purge')
  assert.equal((await manage(h,'bin')).items.length,0)
  await assert.rejects(manage(h,'import',{name:'危险路径',bundle:{...pack,files:[{path:'../a.ts',text:'x'}]}}))
})
test('管理摘要只统计当前工作区，错误保留与定向清除同步',async t=>{
  const h=await host(t)
  const fp=await h.add('input.enter','invalid');await h.op('save',{path:fp.path,revision:fp.revision,text:'export {}'})
  const preview=await manage(h,'preview')
  assert.equal(preview.variables,0);assert.equal(preview.hooks,1);assert.equal(preview.commands,0)
  assert.ok((await h.op('list'))[0].edited)
  await h.op('workspace',{enabled:true})
  const {errors}=await manage(h,'settings');assert.equal(errors.length,1)
  await manage(h,'clear',{workspace:h.id,hook:errors[0].hookId})
  assert.equal((await manage(h,'settings')).errors.length,0)
})

test('脚本任务拒绝任意请求、终端和私有文件，用户可明确退出',async t=>{
  let guard,tool
  const h=await host(t,{tools:{guard(fn){guard=fn;return ()=>{}},register(def){tool=def;return ()=>{}}}})
  const agent={id:'a'},call=(name,args)=>guard({name,arguments:args,agent})
  assert.equal(call('skill',{name:'event-scripts'}),undefined)
  for(const name of ['bash','read','plugin_manager','web_fetch','terminal_open'])assert.ok(call(name,{}))
  assert.ok(call('run_code',{code:'fetch("http://invalid.local")'}))
  assert.equal(call('run_code',{code:'inspect(await tools.event_scripts({"action":"list"}))'}),undefined)
  assert.ok(call('run_code',{code:'inspect(await tools.event_scripts({"action":"list"}));fetch("x")'}))
  assert.equal(JSON.parse(await tool.execute({action:'list'},{agent,signal:new AbortController().signal})).workspaces.length,1)
  const base=resolve(import.meta.dirname,'../../../skills/event-scripts')
  const file_path=join(base,'references/testing/verify.md')
  assert.equal(call('read',{file_path:join(base,'SKILL.md')}),undefined)
  assert.equal(call('read',{file_path}),undefined)
  assert.equal(call('run_code',{code:`inspect(await tools.read({file_path: ${JSON.stringify(file_path)}}))`}),undefined)
  for(const path of [join(base,'scripts/event-scripts.mjs'),join(base,'../../README.md'),join(h.home,'private.md')]){
    assert.ok(call('read',{file_path:path}))
    assert.ok(call('run_code',{code:`inspect(await tools.read(${JSON.stringify({file_path:path})}))`}))
  }
  assert.equal(guard({agent:{id:'other'},name:'bash',arguments:{}}),undefined)
  const msg={role:'user',id:'m',source:{kind:'user'},content:[{type:'text',text:'/event-scripts 退出'}]}
  await h.listeners.get('agent/pre-step')({agent,turn:1,step:1,messages:[msg],signal:new AbortController().signal},async()=>({kind:'reject'}))
  assert.equal(call('bash',{}),undefined)
})
