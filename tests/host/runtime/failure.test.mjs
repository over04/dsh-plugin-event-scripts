import { test } from 'node:test'
import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { host } from '../fixtures/workspace.mjs'
import { input, submission } from '../fixtures/agent.mjs'

test('调用保护：变更后参数或依赖编译失败、非法返回只停用故障项，内部 throw 保持开启，调试可回看和清空', async t => {
  const { op, add, notices, stop, mount, warnings } = await host(t)
  const args = await add(input.type,'args')
  const file = await add(input.type,'dep')
  const helper = join(dirname(file.absolutePath),'../utils/common.ts')
  await writeFile(helper,`export const v: string = 'ok'`)
  await writeFile(file.absolutePath,`import {v} from '../utils/common.ts'; export default async e => ({...e,text:v})`)
  await add(input.type,'shape','return 123')
  await add(input.type,'throws', `throw new TypeError('inside')`)
  const good = await add(input.type,'good')
  await writeFile(good.absolutePath, `export default async (event,context) => {context.get_run().log.info('hello'); return {...event,text:'done'}}`)
  stop(); mount()
  assert.ok((await op('list'))[0].hooks.every(h => h.enabled),JSON.stringify(warnings))
  await writeFile(args.absolutePath,`export default async (event: string) => null`)
  await writeFile(helper,`export const v: string = 123`)
  const reader = (await notices()).body.getReader()
  await reader.read()
  assert.equal((await op('compose',{event:submission()})).text,'done')
  const [{hooks}] = await op('list')
  assert.deepEqual(hooks.map(h=>h.enabled),[false,false,false,true,true],JSON.stringify(hooks))
  assert.match(hooks[0].error,/参数不匹配/)
  assert.match(hooks[1].error,/common.ts/)
  assert.match(hooks[2].error,/返回值/)
  const frame = async reader => JSON.parse(new TextDecoder().decode((await reader.read()).value).slice(6))
  for (const name of ['args','dep','shape']) {
    const msg = await frame(reader)
    assert.equal(msg.level,'error')
    assert.ok(msg.text.includes(name))
  }
  await reader.cancel()
  const debug = (await notices('?stream=debug')).body.getReader()
  const {records} = await frame(debug)
  assert.ok(records.some(r=>r.level==='info' && r.text==='hello' && r.hook==='good' && r.sessionId===input.sessionId))
  assert.ok(records.some(r=>r.text==='inside' && r.source==='runtime'))
  assert.equal(records.filter(r=>r.source==='compile').length,2)
  assert.ok(records.every(r=>r.sessionId===input.sessionId),'调用期间的编译诊断也应关联触发会话')
  await op('clearLogs')
  assert.deepEqual(await frame(debug),{reset:true,records:[]})
  await debug.cancel()
  stop(); mount()
  assert.deepEqual((await op('list'))[0].hooks.map(h=>h.enabled),[false,false,false,true,true])
})


test('隔离引擎拒绝宿主模块，失败与有意拦截区分，后续入口仍执行', async t=>{
  const h=await host(t)
  await h.add('input.enter','blocked',`const path='node:fs';await import(path);return null`)
  await h.add('input.enter','after',`return {...event,text:'passed'}`)
  assert.equal((await h.op('compose',{event:submission()})).text,'passed')
  assert.equal(h.warnings.length,1)
})
