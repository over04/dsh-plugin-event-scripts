import {test} from 'node:test'
import assert from 'node:assert/strict'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {host,bindSource,name} from '../fixtures/workspace.mjs'
import {submission,input} from '../fixtures/agent.mjs'

const schema="const vars=ctx.get_vars({namespace:'cross',session:{n:0},workspace:{n:0},global:{n:0}})"

test('变量在不同 Hook、工作区及重启之间共享且各作用域独立',async t=>{
  const h=await host(t)
  await bindSource(h,'input.enter','writer',[schema,
    'await Promise.all(Array.from({length:5},()=>vars.session.n.increment()))',
    'await vars.workspace.n.increment();await vars.global.n.increment();return event',
  ])
  await bindSource(h,'input.beforeSubmit','reader',[schema,
    "event.text=[await vars.session.n.get(),await vars.workspace.n.get(),await vars.global.n.get()].join(':');return event",
  ])
  const {id}=await h.op('create',{name:'另一个工作区'})
  const {entry}=await h.op('add',{id,event:'input.beforeSubmit',name:'另一个绑定',filename:'other'})
  const file=await h.op('read',{id,path:entry})
  await h.op('save',{id,path:entry,revision:file.revision,text:[
    "import type { Handler } from 'dsh-event-scripts'",
    "const handler:Handler<'input.beforeSubmit'> = async(event,ctx)=>{",
    schema,
    "event.text+='|'+[await vars.session.n.get(),await vars.workspace.n.increment(),await vars.global.n.get()].join(':')",
    'return event','}','export default handler',
  ].join('\n')})
  await h.enable();await h.enable(id)
  const call=async sessionId=>(await h.op('compose',{event:submission({sessionId})})).text
  assert.equal(await call('a'),'5:1:1|5:1:1',JSON.stringify(h.warnings))
  assert.equal(await call('b'),'5:2:2|5:2:2')
  h.stop();h.mount()
  assert.equal(await call('a'),'10:3:3|10:3:3')
  assert.deepEqual(h.warnings,[])
})

test('持久化服务确认会话已删除时清理其变量，保留全局变量和其他会话',async t=>{
  let deleted=false, finish
  const seen=new Promise(resolve=>{finish=resolve})
  const h=await host(t,{sessionPersistence:{async stat(id){
    if (id==='b') {finish();throw Error('temporary failure')}
    if (deleted) throw Object.assign(Error('gone'),{name:'SessionPersistenceNotFoundError'})
  }}})
  await bindSource(h,'input.enter','save',[schema,
    "event.text=[await vars.session.n.increment(),await vars.global.n.increment()].join(':');return event",
  ])
  await h.enable()
  const call=async sessionId=>(await h.op('compose',{event:submission({sessionId})})).text
  assert.equal(await call('a'),'1:1')
  assert.equal(await call('b'),'1:2')
  h.stop();deleted=true;h.mount()
  await seen
  assert.equal(await call('a'),'1:3')
  assert.equal(await call('b'),'2:4')
})

test('类型专属操作、默认值、并发比较及重置在宿主中执行',async t=>{
  const h=await host(t)
  await bindSource(h,'input.enter','atomic',[
    "const v=ctx.get_vars({namespace:'atomic',global:{n:3,enabled:false,ids:['start']}}).global",
    "if(await v.n.exists() || await v.n.get()!==3) throw Error('default')",
    "if(!await v.enabled.toggle() || await v.n.decrement(2)!==1) throw Error('arithmetic')",
    "const results=await Promise.all([v.n.compare_and_set(1,5),v.n.compare_and_set(1,6)])",
    "if(results.filter(Boolean).length!==1 || !await v.n.set_if_greater(9) || await v.n.set_if_greater(9)) throw Error('atomic')",
    "if(await v.ids.push('end')!==2 || !await v.ids.compare_and_set(['start','end'],['two'])) throw Error('push')",
    "await v.ids.clear(); if((await v.ids.get()).length) throw Error('clear')",
    "await v.ids.reset();await v.n.reset();await v.enabled.set(false)",
    "event.text=[await v.ids.get(),await v.n.get(),await v.n.exists(),await v.enabled.get()].join(':');return event",
  ])
  await h.enable()
  assert.equal((await h.op('compose',{event:submission()})).text,'start:3:false:false',JSON.stringify(h.warnings))
  assert.deepEqual(h.warnings,[])
})

test('simulate 默认隔离，显式传入 Map 后可重用宿主同款原子操作',async t=>{
  const h=await host(t)
  const {simulate}=await import(pathToFileURL(join(h.home,'data',name,'node_modules/dsh-event-scripts/index.js')))
  const handler=async(e,ctx)=>{
    const {global,session}=ctx.get_vars({namespace:'sim',global:{n:0},session:{n:0}})
    e.text=[await session.n.increment(),await global.n.increment()].join(':');return e
  }
  const variables=new Map()
  assert.equal((await simulate(handler,input,{variables})).value.text,'1:1')
  assert.equal((await simulate(handler,input,{variables})).value.text,'2:2')
  assert.equal((await simulate(handler,{...input,sessionId:'second'},{variables})).value.text,'1:3')
  assert.equal((await simulate(handler,input)).value.text,'1:1')
})
