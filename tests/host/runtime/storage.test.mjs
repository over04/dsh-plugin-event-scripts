import { test } from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { host, bindSource } from '../fixtures/workspace.mjs'
import { input, submission, testAgent } from '../fixtures/agent.mjs'

test('状态以绑定和会话分区，条件写入拒绝旧值，重挂载只恢复持久数据',async t=>{
  const h=await host(t)
  await bindSource(h,'input.enter','state',[
    `const {state,cache}=ctx.get_session(), shared=ctx.get_run().hook.state`,
    `const old=await state.get('n'), anySession=await shared.get('n')`,
    `event.text=[old?.value??0,anySession?.value??0,await cache.has('n')].join(':')`,
    `await state.set('n', Number(old?.value??0)+1,{if_version:old?.version??null})`,
    `let failed=false;try {await state.set('n',99,{if_version:null})} catch {failed=true}` ,
    `if(!failed) throw Error('cas')`,
    `await shared.set('n',Number(anySession?.value??0)+1);await cache.set('n',true,{ttl_ms:60000});return event`,
  ])
  await h.enable()
  const read=async sessionId=>(await h.op('compose',{event:submission({sessionId})})).text
  assert.equal(await read('a'),'0:0:false',JSON.stringify(h.warnings))
  assert.equal(await read('a'),'1:1:true');assert.equal(await read('b'),'0:2:false')
  h.stop();h.mount()
  assert.equal(await read('a'),'2:3:false');assert.deepEqual(h.warnings,[])
})


test('各版 DSH 分开解析项目主目录和本地工作目录，远程主机不提供本地目录',async t=>{
  const member={id:'project',title:'项目',sessionIds:[input.sessionId]}
  const registry={list:()=>[{...member,path:'/old'}]}
  const h=await host(t,{workspaceRegistry:registry,workingDirectory:{get:()=>'/local'}})
  const {agent}=testAgent(h)
  await bindSource(h,'input.beforeSubmit','paths',[
    `const {project,cwd}=ctx.get_session()`,
    `return {...event,text:[project?.root.path,cwd?.path??'remote'].join(':')}`,
  ])
  await h.enable()
  const paths=async()=>(await h.op('compose',{event:submission()})).text
  assert.equal(await paths(),'/old:/local')
  const remote=session=>{assert.equal(session,agent.session);return {id:'remote',cwd:'/away'}}
  h.services.workingDirectory={environment:remote,get:()=>assert.fail('外部环境不读取本地目录')}
  assert.equal(await paths(),'/old:remote')
  registry.list=()=>[{...member,defaultEnvironmentId:'main'}]
  registry.environments={mainDirectory(id){assert.equal(id,'main');return '/new'}}
  h.services.workingDirectory={host:remote,get:()=>assert.fail('远程主机不读取本地目录')}
  assert.equal(await paths(),'/new:remote')
  h.services.workingDirectory={host:()=>undefined,get:()=>'/other'}
  assert.equal(await paths(),'/new:/other')
  assert.deepEqual(h.warnings,[])
})

test('项目按成员分区，项目移除后只读摘要不能读目录或会话', async t=>{
  let rows=[{id:'pr1',title:'项目',path:'/one',sessionIds:['one','two']}]
  const h=await host(t,{workspaceRegistry:{list:()=>rows}})
  await bindSource(h,'input.beforeSubmit','member',[
    `const project=ctx.get_session().project`,
    `if (!project) return {...event,text:'none'}`,
    `const entry=await project.state.get('seen')`,
    `await project.state.set('seen',event.sessionId)`,
    `return {...event,text:String(entry?.value??'new')}`,
  ])
  await bindSource(h,'project.closed','removed',[
    `const project=ctx.get_project();if ('get_session' in ctx||'root' in project) throw Error('scope')`,
    `ctx.get_run().log.warn(project.name)`,
  ])
  await h.enable()
  const call=async sessionId=>(await h.op('compose',{event:submission({sessionId})})).text
  assert.equal(await call('one'),'new',JSON.stringify(h.warnings));assert.equal(await call('two'),'one')
  assert.equal(await call('other'),'none')
  const done=once(h.bus,'warn',{signal:AbortSignal.timeout(8000)})
  rows=[];h.listeners.get('domain/changed')({domain:'workspace'})
  assert.match((await done)[0],/removed: 项目/)
  assert.equal(await call('one'),'none')
})
