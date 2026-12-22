import { test } from 'node:test'
import assert from 'node:assert/strict'
import { host, bindSource, name, observeThrough } from '../fixtures/workspace.mjs'
import { testAgent, message } from '../fixtures/agent.mjs'

test('状态生命周期跨越轮次，混排时只公布用户消息，纯脚本不重入',async t=>{
  const h=await host(t)
  const {agent,append,pre,frame}=testAgent(h)
  await bindSource(h,'agent.statusChanged','status',[`ctx.get_run().log.warn(event.status)`])
  await bindSource(h,'message.userCommitted','user',[`ctx.get_run().log.warn(event.messageId)`])
  await bindSource(h,'stream.started','stream',[`ctx.get_run().log.warn(event.attemptId)`])
  await bindSource(h,'turn.completed','end',[`ctx.get_run().log.warn(String(event.turn))`])
  const drain=await observeThrough(h)
  const status=status=>h.listeners.get('agent/status')({agent,status})
  for(const turn of [1,2,3]) {
    const human=message('user-'+turn),child=message('derived-'+turn,name)
    const messages=turn===1?[human]:turn===2?[child,human]:[child]
    status('running')
    await pre(messages,turn)
    append('step/start',{turn,step:1})
    for (const msg of messages) append('user/message',msg)
    frame({type:'start',turn,step:1,attemptId:'reply-'+turn})
    append('turn/end',{turn,reason:{kind:'completed'}})
    status('idle')
  }
  assert.deepEqual(await drain(),[
    'status: running','user: user-1','stream: reply-1','end: 1','status: idle',
    'status: running','user: user-2','stream: reply-2','end: 2','status: idle',
  ])
})
