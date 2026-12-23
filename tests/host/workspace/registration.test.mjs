import { test } from 'node:test'
import assert from 'node:assert/strict'
import { host } from '../fixtures/workspace.mjs'

test('原生同名命令注册失败时持久停用并反馈原因，消除冲突后可重试',async t=>{
  const reserved=new Set(['goal'])
  const h=await host(t,{commands:{list:()=>[],register({name}){
    if(reserved.has(name))throw Error('already registered: '+name)
    reserved.add(name);return ()=>reserved.delete(name)
  }}})
  await h.op('add',{event:'command.invoked',commandName:'goal',name:'目标',filename:'goal'})
  const hook=(await h.enable()).hooks[0]
  assert.equal(hook.enabled,false)
  assert.match(hook.error,/goal/)
  h.stop();h.mount()
  const read=async()=>(await h.op('list'))[0].hooks[0]
  assert.equal((await read()).enabled,false)
  reserved.delete('goal')
  await h.op('enable',{hookId:hook.id,enabled:true})
  assert.equal((await read()).enabled,true)
  assert.equal((await read()).error,undefined)
  assert.ok(reserved.has('goal'))
  await h.op('enable',{hookId:hook.id,enabled:false})
  assert.ok(!reserved.has('goal'))
})

test('重挂载时出现原生命令冲突，首次读取目录已显示停用',async t=>{
  let conflict=false
  const h=await host(t,{commands:{list:()=>[],register(){if(conflict)throw Error('already registered');return ()=>{}}}})
  await h.op('add',{event:'command.invoked',commandName:'test',name:'脚本命令',filename:'command'})
  await h.enable()
  h.stop();conflict=true;h.mount()
  const hook=(await h.op('list'))[0].hooks[0]
  assert.equal(hook.enabled,false);assert.match(hook.error,/already registered/)
})
