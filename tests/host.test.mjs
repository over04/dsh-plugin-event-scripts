import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, realpath, rm, symlink, readFile, writeFile } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { tmpdir } from 'node:os'
import { once, EventEmitter } from 'node:events'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { apply, name } from '../lib/index.js'

async function host(t) {
  const root = await realpath(tmpdir())
  const home = await mkdtemp(join(root, 'event-scripts-test-'))
  const before = process.env.DSH_HOME
  process.env.DSH_HOME = home
  const listeners = new Map(), clean = [], warnings = [], bus = new EventEmitter()
  let handle
  const ctx = {
    connection: { fetch: { register(route) { handle = route.fetch; return () => { handle = undefined } } } },
    logger: { warn: message => { warnings.push(message); bus.emit('warn', message) } },
    effect: f => clean.push(f()), inject: (_, f) => f(ctx),
    on: (key, f) => { listeners.set(key, f); return () => listeners.delete(key) },
  }
  const mount = () => apply(ctx)
  const stop = () => { for (const f of clean.splice(0).reverse()) f() }
  t.after(async () => {
    stop()
    if (before === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = before
    assert.equal(dirname(home), root)
    assert.ok(home.startsWith(join(root, 'event-scripts-test-')))
    await rm(home, { recursive: true, force: true })
  })
  mount()
  const call = async body => {
    const res = await handle(new Request('http://localhost/api/' + name, {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body),
    }))
    const result = await res.json()
    if (!res.ok) throw Error(result.error)
    return result
  }
  const { id } = await call({ op: 'create', name: '演示项目' })
  const op = (op, args) => call({ op, id, ...args })
  const add = async (event, filename, body) => {
    const { entry } = await op('add', { event, name: filename, filename })
    const file = await op('read', { path: entry })
    if (body) await op('save', { path: entry, revision: file.revision, text: `export default async (event: { text: string }) => { ${body} }` })
    return file
  }
  const notices = () => handle(new Request('http://localhost/api/' + name, {headers:{accept:'text/event-stream'}}))
  return { id, home, op, add, stop, mount, listeners, warnings, bus, notices }
}

const input = { type: 'input.enter', sessionId: 'session-1', text: '你好', timestamp: 1, mode: 'queue', attachmentCount: 0 }
test('三类生成的入口共用工作区 SDK，能在标准 TS 项目中独立通过检查', async t => {
  const { add } = await host(t)
  const { absolutePath } = await add('input.enter', 'enter')
  await add('prompt.beforeSend', 'before')
  await add('prompt.afterSend', 'after')
  const project = dirname(dirname(dirname(absolutePath)))
  const tsc = fileURLToPath(new URL('../node_modules/typescript/bin/tsc',import.meta.url))
  execFileSync(process.execPath,[tsc,'--noEmit','--project',project], {cwd:project, stdio:'inherit'})
})

test('ctx 可以读取脚本工作区、记录日志和发送通知，返回值仍能拦截输入', async t => {
  const { id, op, add, notices, warnings, stop } = await host(t)
  const entry = await add('input.enter','notice')
  assert.match(entry.text, /async \(event, ctx\)/)
  await op('save', {path:entry.path, revision:entry.revision, text:`
    export default async (event, ctx) => {
      const { files, root } = ctx.workspace
      const project = JSON.parse(await files.readText('package.json'))
      if (!root.endsWith(ctx.workspace.id) || !(await files.list()).some(f => f.path === ctx.hook.entry)) throw Error('workspace')
      ctx.log.warn(project.name)
      ctx.ui.notify.warning(ctx.hook.name + ':' + event.text, 1250)
      return null
    }` })
  const reader = (await notices()).body.getReader()
  await reader.read() // initial SSE comment
  assert.equal(await op('enter',{event:input}),null)
  assert.match(warnings[0],new RegExp('演示项目 / notice: events-' + id))
  stop()
  const frame = new TextDecoder().decode((await reader.read()).value)
  assert.deepEqual(JSON.parse(frame.slice('data: '.length)),{level:'warning',text:'notice:你好',holdMs:1250,sessionId:input.sessionId})
  assert.ok((await reader.read()).done)
})

test('项目持久化、入口模板、安全路径、冲突与解绑保留文件', async t => {
  const { id, home, op, stop, mount, listeners } = await host(t)
  const params = { event: 'input.enter', name: '清洗输入', filename: 'clean.ts' }
  const { entry, catalog } = await op('add', params)
  assert.equal(entry, 'src/hooks/clean.ts')
  const { text, absolutePath, revision } = await op('read', {path: entry})
  assert.match(text, /InputEnterHandler/)
  assert.equal(absolutePath, join(home, 'data', name, 'workspaces', id, entry))
  assert.ok((await op('tree')).some(f => f.path === 'src/utils'))
  await assert.rejects(op('add', params))
  await assert.rejects(op('add', {...params, filename:'../unsafe'}))
  await assert.rejects(op('read', {path:'../workspaces.json'}))
  await symlink(absolutePath, join(dirname(absolutePath), 'link.ts'))
  await assert.rejects(op('read', {path:'src/hooks/link.ts'}))
  await op('save', {path:entry, text: 'export {}', revision})
  await assert.rejects(op('save', {path:entry, text, revision}), /修改/)
  stop(); assert.equal(listeners.size, 0); mount()
  const [restored] = await op('list')
  assert.match(restored.hooks[0].error, /default/)
  assert.deepEqual(restored, {...catalog[0],hooks:[{...catalog[0].hooks[0], enabled:false, error:restored.hooks[0].error}]})
  await op('unlink', {hookId:catalog[0].hooks[0].id})
  assert.equal((await op('read', {path:entry})).text, 'export {}')
  await assert.rejects(op('add', params))
})

test('真实 TS 脚本可引用项目模块；顺序改写、禁用、错误和 null 分开处理', async t => {
  const { op, add, warnings } = await host(t)
  const f = await add('input.enter', 'one', `const { suffix } = await import('../utils/tools.ts'); event.text += suffix; return event`)
  await writeFile(join(dirname(f.absolutePath), '../utils/tools.ts'), `export const suffix: string = '!'`)
  await add('input.enter', 'two', 'event.text = "bad"; throw new Error("script failed")')
  await add('input.enter', 'three', `return { ...event, mode: 'steer', text: event.text + '3' }`)
  assert.deepEqual(await op('enter', {event:input}), {...input, mode:'steer', text:'你好!3'})
  assert.match(warnings[0], /two.*script failed/)
  const [{hooks}] = await op('list')
  await op('enable', { hookId:hooks[2].id, enabled:false })
  assert.equal((await op('enter', {event:input})).text, '你好!')
  await add('input.enter', 'block', 'return null')
  await add('input.enter', 'unreachable', 'throw Error("unreachable")')
  assert.equal(await op('enter', {event:input}), null)
  assert.equal(warnings.length, 3)
})

test('队列与插话在实际消费时才处理；保留附件、过滤上下文、仅在首次流启动后通知', async t => {
  const { listeners, add, warnings, bus } = await host(t)
  await add('prompt.beforeSend','before', `if (event.text === 'stop') return null; event.text += '!'; return event`)
  await add('prompt.afterSend','after', 'throw Error(`after:${event.text}`)')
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

test('工作区独立启停，关闭后保留 Hook 配置，重挂载仍关闭，不影响其他工作区', async t => {
  const { op, add, stop, mount } = await host(t)
  await add('input.enter', 'one', `event.text += '!'; return event`)
  await add('input.enter', 'off', 'return null')
  const [{hooks}] = await op('list')
  await op('enable',{hookId:hooks[1].id,enabled:false})
  const {id} = await op('create',{name:'另一个工作区'})
  const {entry} = await op('add',{id,name:'other',filename:'other',event:input.type})
  const other = await op('read',{id,path:entry})
  await op('save',{id,path:entry,revision:other.revision,text:`export default async event => ({...event,text:event.text + '?'})`})
  assert.equal((await op('enter',{event:input})).text,'你好!?')
  await op('workspace',{enabled:false})
  stop(); mount()
  const [ws] = await op('list')
  assert.equal(ws.enabled,false)
  assert.deepEqual(ws.hooks.map(h=>h.enabled),[true,false])
  assert.equal((await op('enter',{event:input})).text,'你好?')
  const {catalog} = await op('workspace',{enabled:true})
  assert.deepEqual(catalog[0].hooks,ws.hooks)
  assert.equal((await op('enter',{event:input})).text,'你好!?')
})

test('已有脚本按目录绑定、原文不变，拒绝重复、非脚本、声明、链接和越界路径', async t => {
  const { op, stop, mount } = await host(t)
  const [{root}] = await op('list')
  const path = 'src/utils/已有 脚本.ts'
  const text = `export default async event => ({...event,text:'ok'})`
  await writeFile(join(root,path),text)
  await symlink(join(root,path), join(root,'link.ts'))
  const bind = path => op('bind',{event:input.type,name:'复用',path})
  for (const invalid of ['../out.ts','/root.ts','src/../foo.ts','dsh-event-scripts.d.ts','package.json','link.ts','missing.ts']) {
    await assert.rejects(bind(invalid))
  }
  const {catalog, entry} = await bind(path)
  assert.equal(entry,path)
  assert.equal(catalog[0].hooks[0].enabled,true)
  await assert.rejects(bind(path),/已使用/)
  stop(); mount()
  assert.equal((await op('enter',{event:input})).text,'ok')
  await op('unlink',{hookId:catalog[0].hooks[0].id})
  assert.equal((await op('read',{path})).text,text)
})

test('旧索引默认开启；启动隔离坏入口和依赖，不执行模块；晚连接收到全局提示，修复后重试', async t => {
  const { home, op, add, stop, mount, notices, warnings } = await host(t)
  const [{root}] = await op('list')
  const flag = join(root,'effect.txt')
  const good = await add(input.type,'good')
  await writeFile(good.absolutePath, `import {writeFileSync} from 'node:fs'; writeFileSync(${JSON.stringify(flag)}, 'ran'); export default async e => e`)
  const broken = await add(input.type,'broken')
  await writeFile(broken.absolutePath,'export default async ( => 42')
  const invalid = await add(input.type,'wrong')
  await writeFile(invalid.absolutePath, 'export default 42')
  const dependent = await add(input.type,'dependent')
  await writeFile(dependent.absolutePath, `import {x} from '../utils/x.ts'; export default async () => x`)
  await writeFile(join(root,'src/utils/x.ts'),`export const x: number = 'bad'`)
  await add('prompt.afterSend','after')
  await add('prompt.beforeSend','before')
  stop()
  const registry = join(home,'data',name,'workspaces.json')
  const json = JSON.parse(await readFile(registry,'utf8'))
  delete json[0].enabled
  await writeFile(registry, JSON.stringify(json))
  mount()
  const [ws] = await op('list')
  assert.equal(ws.enabled,true)
  assert.deepEqual(ws.hooks.map(h=>h.enabled),[true,false,false,false,true,true],JSON.stringify(warnings))
  await assert.rejects(readFile(flag),{code:'ENOENT'})
  assert.match(ws.hooks[1].error,/broken.ts:1:/)
  assert.match(ws.hooks[2].error,/default/)
  assert.match(ws.hooks[3].error,/utils[\\/]x\.ts/)
  assert.deepEqual(JSON.parse(await readFile(registry,'utf8'))[0].hooks,ws.hooks)
  const reader = (await notices()).body.getReader()
  await reader.read()
  const notice = JSON.parse(new TextDecoder().decode((await reader.read()).value).slice(6))
  assert.equal(notice.sessionId,null)
  assert.equal(notice.level,'error')
  assert.match(notice.text,/3 个 Hook.*broken/)
  await reader.cancel()
  const retry = () => op('enable',{hookId:ws.hooks[1].id,enabled:true})
  assert.equal((await retry()).catalog[0].hooks[1].enabled,false)
  await writeFile(broken.absolutePath,broken.text)
  const fixed = (await retry()).catalog[0].hooks[1]
  assert.ok(fixed.enabled && !fixed.error)
})

test('开启工作区时只检查待运行的 Hook，坏脚本逐个关闭且立即推送提示', async t => {
  const {op, add, notices, stop, mount} = await host(t)
  const good = await add(input.type,'good', `event.text += '!'; return event`)
  const bad = await add(input.type,'bad')
  await op('workspace',{enabled:false})
  await writeFile(bad.absolutePath,`import './missing.ts'; export default async () => null`)
  stop(); mount()
  assert.deepEqual((await op('list'))[0].hooks.map(h=>h.enabled), [true,true])
  const reader = (await notices()).body.getReader()
  await reader.read()
  const { catalog:[ws] } = await op('workspace',{enabled:true})
  assert.equal(ws.enabled,true)
  assert.deepEqual(ws.hooks.map(h=>h.enabled),[true,false])
  assert.match(ws.hooks[1].error,/missing/)
  assert.match(new TextDecoder().decode((await reader.read()).value),/已停用 Hook.*bad/)
  assert.equal((await op('enter',{event:input})).text,'你好!')
  assert.equal((await op('read',{path:good.path})).text.includes('event.text'),true)
  await reader.cancel()
})
