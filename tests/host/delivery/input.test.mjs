import { test } from 'node:test'
import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { once } from 'node:events'
import { host, bindSource, name } from '../fixtures/workspace.mjs'
import { input, submission, testAgent } from '../fixtures/agent.mjs'

test('真实 TS 脚本可引用项目模块；顺序改写、禁用、错误和 null 分开处理', async t => {
  const { op, add, warnings, enable } = await host(t)
  const f = await add('input.enter', 'one', `const { suffix } = await import('../utils/tools.ts'); event.text += suffix; return event`)
  await writeFile(join(dirname(f.absolutePath), '../utils/tools.ts'), `export const suffix: string = '!'`)
  await add('input.enter', 'two', 'event.text = "bad"; throw new Error("script failed")')
  await add('input.enter', 'three', `return { ...event, mode: 'steer', text: event.text + '3' }`)
  await enable()
  assert.deepEqual(await op('compose', {event:submission()}), {mode:'steer', text:'你好!3'})
  assert.match(warnings[0], /two.*script failed/)
  const [{hooks}] = await op('list')
  await op('enable', { hookId:hooks[2].id, enabled:false })
  assert.equal((await op('compose', {event:submission()})).text, '你好!')
  await add('input.enter', 'block', 'return null')
  await add('input.enter', 'unreachable', 'throw Error("unreachable")')
  await enable()
  assert.equal(await op('compose', {event:submission()}), null)
  assert.equal(warnings.length, 3)
})

test('队列与插话在实际消费时才处理；保留附件、过滤上下文、仅在首次流启动后通知', async t => {
  const { listeners, add, warnings, bus, enable } = await host(t)
  await add('prompt.beforeSend','before', `if (event.text === 'stop') return null; event.text += '!'; return event`)
  await add('prompt.afterSend','after', 'throw Error(`after:${event.text}`)')
  await enable()
  const agent = { id: 'demo' }
  const message = (id, text, kind='user') => Object.freeze({source:{kind}, role:'user', id, content:[{type:'text',text},{type:'image',data:'abc'}]})
  const kept = message('1','keep'), stop = message('2','stop'), context = message('ctx','system','runtime-context')
  const pre = async (messages, step) => listeners.get('agent/pre-step')({agent,turn:4,step,messages,signal:new AbortController().signal},
    async () => ({kind:'enter', messages:[...messages, context]}))
  assert.deepEqual((await pre([stop],1)).messages, [])
  const decision = await pre([kept,stop],2)
  assert.equal(decision.messages.length,2)
  assert.equal(decision.messages[0].content[0].text, 'keep!')
  assert.equal(kept.content[0].text,'keep')
  assert.equal(decision.messages[0].content[1],kept.content[1])
  assert.equal(decision.messages[1],context)
  for (const data of decision.messages) listeners.get('session/event')(agent, {type:'user/message', data})
  assert.equal(warnings.length, 0)
  const result = once(bus,'warn', {signal: AbortSignal.timeout(4000)})
  for(let i=0;i<2;i++) listeners.get('agent/assistant-stream')({agent,frame:{type:'start',turn:4,step:2}})
  assert.match((await result)[0], /after:keep!/)
  assert.deepEqual((await pre([],3)).messages, [context])
  assert.equal(warnings.length,1)
})


test('替换提交必须确认，重复确认、重放和脚本派生输入均不再次进入处理链',async t=>{
  const h=await host(t)
  const {sent,pre,agent,append,frame}=testAgent(h)
  await bindSource(h,'input.beforeSubmit','split',[
    `const {submission}=ctx.get_run()`,
    `submission.send(new Content('B')); submission.send('C')`,
    `if ((await submission.preview()).message_count!==2) throw Error('count')`,
    `return event.text==='keep'?event:null`,
  ])
  await h.add('prompt.beforeSend','guard',`throw Error('递归')`)
  await h.add('prompt.afterSend','again',`throw Error('递归')`)
  await h.enable()
  assert.equal((await h.op('compose',{event:submission({text:'keep'})})).text,'keep')
  const event=submission()
  const {ticket}=await h.op('compose',{event})
  assert.ok(ticket,JSON.stringify(h.warnings))
  assert.deepEqual(sent,[])
  assert.equal(await h.op('compose',{event}),null)
  await assert.rejects(h.op('commit',{sessionId:'other',ticket}),/EXPIRED/)
  assert.equal(await h.op('commit',{sessionId:agent.id,ticket}),true)
  await assert.rejects(h.op('commit',{sessionId:agent.id,ticket}),/EXPIRED/)
  assert.deepEqual(sent.map(m=>m.content[0].text),['B','C'])
  assert.equal(new Set(sent.map(m=>m.id)).size,2)
  for (const msg of sent) {
    assert.equal(msg.source.kind,name);assert.equal(msg.source.rootId,event.submissionId)
    assert.deepEqual((await pre([msg])).messages,[msg])
    append('user/message',msg); frame({type:'start',turn:1,step:1,attemptId:'q'})
  }
  assert.deepEqual(h.warnings,[])
})
