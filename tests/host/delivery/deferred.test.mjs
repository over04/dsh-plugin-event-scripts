import { test } from 'node:test'
import assert from 'node:assert/strict'
import { host, bindSource, name } from '../fixtures/workspace.mjs'
import { testAgent, message } from '../fixtures/agent.mjs'

test('同一会话只在空闲后按顺序交给原生队列，前一次同步唤醒不丢后一次',async t=>{
  const h=await host(t)
  const {agent,pre,sent}=testAgent(h)
  await bindSource(h,'prompt.beforeSend','replace',[`ctx.get_run().submission.send('re:'+event.text)`, `return null`])
  await h.enable()
  const idle=Promise.withResolvers(), nextIdle=Promise.withResolvers()
  agent.status='running'
  agent.whenIdle=()=>sent.length ? nextIdle.promise : idle.promise
  agent.followup=msg=>{sent.push(msg);agent.status='running'}
  for (const [id,step] of [['A',2],['B',3]]) {
    assert.deepEqual((await pre([message(id)],1,step)).messages,[])
  }
  assert.deepEqual(sent,[])
  agent.status='idle'
  idle.resolve()
  await new Promise(resolve=>setImmediate(resolve))
  assert.deepEqual(sent.map(m=>m.content[0].text),['re:A'])
  agent.status='idle'
  nextIdle.resolve()
  await new Promise(resolve=>setImmediate(resolve))
  assert.deepEqual(sent.map(m=>m.content[0].text),['re:A','re:B'])
  assert.deepEqual(h.warnings,[])
})

test('首步纯拦截后唤醒剩余脚本消息，派生输入仍跳过脚本',async t=>{
  const h=await host(t)
  const {agent,pre}=testAgent(h)
  await bindSource(h,'prompt.beforeSend','stop',[`return null`])
  await h.enable()
  let wakes=0
  agent.wakeDriver=()=>{wakes++}
  const child=message('child',name)
  agent.inbox.nextTurn.push(child)
  assert.deepEqual((await pre([message('A')])).messages,[])
  await Promise.resolve()
  assert.equal(wakes,1)
  assert.deepEqual((await pre([child],2)).messages,[child])
  let publicWakes=0
  agent.wake=function(){assert.equal(this,agent);publicWakes++}
  await pre([message('next')],3)
  await Promise.resolve()
  assert.equal(publicWakes,1)
  agent.inbox.nextTurn.length=0
  await pre([message('other')],4)
  await Promise.resolve()
  assert.equal(publicWakes,1)
  assert.equal(wakes,1)
})

test('释放代理后不执行仍在等待的替换',async t=>{
  const h=await host(t)
  const {agent,pre,sent}=testAgent(h)
  await bindSource(h,'prompt.beforeSend','replace',[`ctx.get_run().submission.send('B');return null`])
  await h.enable()
  const gate=Promise.withResolvers()
  agent.whenIdle=()=>gate.promise
  await pre([message('A')])
  h.listeners.get('agent/disposed')({agent})
  gate.resolve()
  await Promise.resolve()
  assert.deepEqual(sent,[])
})
