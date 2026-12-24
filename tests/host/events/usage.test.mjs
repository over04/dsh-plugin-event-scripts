import {test} from 'node:test'
import assert from 'node:assert/strict'
import {host,bindSource,observeThrough} from '../fixtures/workspace.mjs'
import {message,testAgent} from '../fixtures/agent.mjs'

test('请求按尝试与压缩分别计量；压缩不混入步骤，运行统计与变量按来源归属',async t=>{
  const h=await host(t),{pre,append,agent}=testAgent(h)
  await bindSource(h,'usage.requestRecorded','requests',[
    `ctx.get_run().log.warn(event.kind+':'+event.usage.cached_input_tokens)`,
    `await ctx.get_vars({namespace:'requests',session:{n:0}}).session.n.increment()`,
  ])
  await bindSource(h,'usage.stepRecorded','steps',[`ctx.get_run().log.warn('step:'+event.usage.cached_input_tokens)`])
  await bindSource(h,'usage.compactionRecorded','compact',[`ctx.get_run().log.warn('compact:'+event.beforeTokens)`])
  const flush=await observeThrough(h)
  await pre([message('test')]);append('step/start',{turn:1,step:1})
  const usage=cacheReadTokens=>({inputTokens:100-cacheReadTokens,outputTokens:1,totalTokens:101,cacheReadTokens,cacheWriteTokens:0})
  append('assistant/attempt',{turn:1,step:1,stream:[{chunk:{type:'usage',usage:usage(40)}}]})
  append('assistant/message',{turn:1,step:1,usage:usage(80),message:{id:'a',role:'assistant',content:[]}})
  append('step/end',{turn:1,step:1});append('turn/end',{turn:1,reason:{kind:'completed'}})
  append('compaction/start',{turn:null,compactionId:'c'})
  append('compaction/summary',{turn:null,compactionId:'c',shadowedTokenCount:900,usage:usage(55)})
  append('compaction/end',{turn:null,compactionId:'c'})
  const lines=(await flush()).join('|')
  assert.match(lines,/normal:40.*retry:80.*step:120.*compact:900.*compaction:55/)
  const inspect=action=>h.op('manage',{data:{action}})
  const [item]=await inspect('variables');assert.equal(item.owner,agent.id);assert.equal(item.value,3)
  const metrics=await inspect('metrics');assert.equal(metrics.stats.find(x=>x.last.hook==='requests').calls,3)
  await h.op('manage',{data:{action:'reset',entries:[item]}});assert.deepEqual(await inspect('variables'),[])
})

test('用量结算直接通知来源会话，按轮去重；全局脚本通知不冒充宿主诊断', {timeout:15000},async t=>{
  const h=await host(t)
  const {agent,pre,append}=testAgent(h)
  const file=await h.add('usage.stepRecorded','cache-warning')
  const text=[
    "import type { Handler, VariableSchema } from 'dsh-event-scripts'",
    "",
    "const variables = {",
    "  namespace: 'cache-monitor',",
    "  session: { lastWarnedTurn: 0 },",
    "  global: { threshold: 0.9, totalWarnings: 0 },",
    "} satisfies VariableSchema",
    "",
    "const handler: Handler<'usage.stepRecorded'> = async (event, ctx) => {",
    "  const {session,global}=ctx.get_vars(variables)",
    "  const cache=event.usage.cache",
    "  if (event.turn<=3 || cache.kind!=='known') return",
    "  if (cache.rate>=await global.threshold.get()) return",
    "  if (!await session.lastWarnedTurn.set_if_greater(event.turn)) return",
    "  ctx.get_client().notify(`第 ${event.turn} 轮缓存命中率 ${(cache.rate*100).toFixed(1)}%`, {level:'warning'})",
    "  await global.totalWarnings.increment()",
    "}",
    "",
    "export default handler",
  ].join('\n')
  await h.op('save',{path:file.path,revision:file.revision,text})
  await bindSource(h,'workspace.renamed','barrier',[
    "const v=ctx.get_vars({namespace:'cache-monitor',global:{totalWarnings:0}})",
    "ctx.get_client().notify('count:'+await v.global.totalWarnings.get())",
  ])
  await h.enable()
  const stream=(await h.notices()).body.getReader()
  await stream.read()
  const read=async()=>JSON.parse(new TextDecoder().decode((await stream.read()).value).slice(6))
  const step=(turn,step,read)=>{
    append('step/start',{turn,step})
    append('assistant/message',{turn,step,message:{id:`${turn}-${step}`,role:'assistant',content:[]},
      usage:{inputTokens:90-(read??0),cacheReadTokens:read,cacheWriteTokens:10,totalTokens:105,outputTokens:5}})
    append('step/end',{turn,step})
  }
  await pre([message('early')],3);step(3,1,20)
  await pre([message('alert')],4)
  step(4,1,90);step(4,2,undefined);step(4,3,85);step(4,4,40)
  assert.deepEqual(await read(),{sessionId:agent.id,level:'warning',text:'第 4 轮缓存命中率 85.0%'})
  await h.op('rename',{name:'工作区改名'})
  assert.deepEqual(await read(),{sessionId:null,script:true,level:'info',text:'count:1'})
  await stream.cancel()
  assert.deepEqual(h.warnings,[])
})
