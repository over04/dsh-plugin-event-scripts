import { test } from 'node:test'
import assert from 'node:assert/strict'
import { symlink } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { host, name } from '../fixtures/workspace.mjs'
import { input, submission } from '../fixtures/agent.mjs'

test('项目持久化、入口模板、安全路径、冲突与解绑保留文件', async t => {
  const { id, home, op, stop, mount, listeners } = await host(t)
  const params = { event: 'input.enter', name: '清洗输入', filename: 'clean.ts' }
  const { entry, catalog } = await op('add', params)
  assert.equal(entry, 'src/hooks/clean.ts')
  const { text, absolutePath, revision } = await op('read', {path: entry})
  assert.match(text, /Handler<'input.enter'>/)
  assert.equal(absolutePath, join(home, 'data', name, 'workspaces', id, entry))
  assert.ok((await op('tree')).some(f => f.path === 'src/utils'))
  await assert.rejects(op('add', params))
  await assert.rejects(op('add', {...params, filename:'../unsafe'}))
  await assert.rejects(op('read', {path:'../projects.json'}))
  await symlink(absolutePath, join(dirname(absolutePath), 'link.ts'))
  await assert.rejects(op('read', {path:'src/hooks/link.ts'}))
  await op('save', {path:entry, text: 'export {}', revision})
  await assert.rejects(op('save', {path:entry, text, revision}), /修改/)
  stop(); assert.equal(listeners.size, 0); mount()
  const [restored] = await op('list')
  assert.deepEqual(restored,catalog[0])
  const invalid=(await op('workspace',{enabled:true})).catalog[0]
  assert.equal(invalid.enabled,false)
  assert.match(invalid.hooks[0].error,/default/)
  await op('unlink', {hookId:catalog[0].hooks[0].id})
  assert.equal((await op('read', {path:entry})).text, 'export {}')
  await assert.rejects(op('add', params))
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
  await op('workspace',{enabled:true})
  await op('workspace',{id,enabled:true})
  assert.equal((await op('compose',{event:submission()})).text,'你好!?')
  await op('workspace',{enabled:false})
  stop(); mount()
  const [ws] = await op('list')
  assert.equal(ws.enabled,false)
  assert.deepEqual(ws.hooks.map(h=>h.enabled),[true,false])
  assert.equal((await op('compose',{event:submission()})).text,'你好?')
  const {catalog} = await op('workspace',{enabled:true})
  assert.deepEqual(catalog[0].hooks,ws.hooks)
  assert.equal((await op('compose',{event:submission()})).text,'你好!?')
})
