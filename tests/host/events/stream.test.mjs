import { test } from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { host, bindSource, name } from '../fixtures/workspace.mjs'
import { submission, testAgent } from '../fixtures/agent.mjs'

test('流增量合并、步骤归属、用量结算与只读角色按实际记录装配',async t=>{
  const h=await host(t)
  const {pre,append,frame}=testAgent(h)
  await bindSource(h,'stream.textDelta','delta',[`ctx.get_run().log.warn(event.delta+'#'+ctx.get_session().turn.step.attempt.id)`])
  await bindSource(h,'usage.stepRecorded','usage',[
    `const s=ctx.get_session(),t=s.turn,p=t.step`,
    `if(p.turn!==t || t.session!==s || 'submission' in ctx.get_run() || 'set' in s.state) throw Error('scope')`,
    `ctx.get_run().log.warn([s.usage.total_tokens,t.usage.total_tokens,p.usage.total_tokens,event.usage.total_tokens].join(':'))`,
  ])
  await h.enable()
  const msg={id:'m',role:'user',source:{kind:'user'},content:[{type:'text',text:'a'}]}
  const done=once(h.bus,'warn',{signal:AbortSignal.timeout(8000)})
  await pre([msg]);append('step/start',{turn:1,step:1});append('user/message',msg)
  frame({type:'start',attemptId:'att',turn:1,step:1})
  for(const [index,text] of ['a','b'].entries()) frame({type:'chunk',attemptId:'att',index,chunk:{type:'text-delta',index:0,text}})
  frame({type:'chunk',attemptId:'att',index:2,chunk:{type:'finish',reason:{kind:'stop'}}})
  append('assistant/message',{turn:1,step:1,usage:{inputTokens:2,outputTokens:3,totalTokens:7,cacheReadTokens:2},message:{role:'assistant',id:'a',content:[]}})
  append('step/end',{turn:1,step:1});append('turn/end',{turn:1,reason:{kind:'completed'}})
  assert.match((await done)[0],/ab#att/)
  assert.match((await once(h.bus,'warn',{signal:AbortSignal.timeout(8000)}))[0],/7:7:7:7/)
})


test('只读事件忽略返回值，派生输入和历史重放不能构造新的步骤执行链', async t=>{
  const h=await host(t)
  const {pre,append,frame}=testAgent(h)
  await bindSource(h,'step.started','step',[`ctx.get_run().log.warn(String(event.turn))`])
  await h.enable()
  const child={role:'user',id:'child',source:{kind:name,rootId:'root'},content:[{type:'text',text:'derived'}]}
  await pre([child]);append('step/start',{turn:1,step:1});frame({type:'start',attemptId:'one',turn:1,step:1})
  append('turn/end',{turn:1,reason:{kind:'completed'}});append('step/start',{turn:2,step:1})
  const done=once(h.bus,'warn',{signal:AbortSignal.timeout(8000)})
  await pre([{...child,id:'human',source:{kind:'user'}}],3);append('step/start',{turn:3,step:1})
  assert.match((await done)[0],/step: 3$/)
  assert.equal(h.warnings.length,1)
})
