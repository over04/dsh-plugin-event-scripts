import { test } from 'node:test'
import assert from 'node:assert/strict'
import { host, bindSource, observeThrough } from '../fixtures/workspace.mjs'
import { testAgent, message, submission } from '../fixtures/agent.mjs'

test('跨轮对比最后已知容量，流启动时锁定当前步骤路由且历史不变',async t=>{
  const h=await host(t)
  const {agent,pre,frame,append}=testAgent(h)
  await bindSource(h,'model.capacityChanged','capacity',[`ctx.get_run().log.warn(event.oldLimit+'>'+event.newLimit)`])
  await bindSource(h,'stream.started','stream',[
    `const session=ctx.get_session()`,
    `const first=await (await session.turns.get(1))?.steps.get(1)`,
    `ctx.get_run().log.warn(session.turn.step.locked_model?.model_id+':'+first?.locked_model?.model_id)`,
  ])
  const drain=await observeThrough(h)
  for (const turn of [1,2,3]) {
    const model=turn===1?'m1':'m2'
    agent.model.current=()=>({provider:'b',model})
    await pre([message('m'+turn)],turn)
    append('step/start',{turn,step:1})
    if (turn!==3) append('request/context',{provider:'b',model,contextWindow:turn===1?1024:2048})
    frame({type:'start',turn,step:1,attemptId:'req'+turn})
    append('step/end',{turn,step:1});append('turn/end',{turn,reason:{kind:'completed'}})
  }
  assert.deepEqual(await drain(),['stream: m1:m1','capacity: 1024>2048','stream: m2:m1','stream: m2:m1'])
})

test('同名模型按服务方精确读取并缓存容量，未知保持 null，目录失效后重查',async t=>{
  const h=await host(t)
  testAgent(h)
  let lookups=0
  h.services.llm={
    listProviders:()=>[{id:'a'},{id:'b'}],
    listModels:async provider=>[{id:'common',provider}],
    async resolveModelInfo(provider,id){lookups++;if(provider==='a') throw Error('unavailable');return {provider,id,context:{contextWindow:32768}}}
  }
  await bindSource(h,'input.enter','catalog',[
    `const models=ctx.get_settings().get_models()`,
    `event.text=models.map(m=>m.provider_id+':'+m.context_limit).join('|');return event`,
  ])
  await h.enable()
  const run=async()=>assert.equal((await h.op('compose',{event:submission()})).text,'a:null|b:32768')
  await run();await run();assert.equal(lookups,2)
  h.listeners.get('llm/models-updated')()
  await run();assert.equal(lookups,4)
})
