import { test } from 'node:test'
import assert from 'node:assert/strict'
import { symlink, writeFile } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { host } from '../fixtures/workspace.mjs'
import { input, submission } from '../fixtures/agent.mjs'

test('已有脚本按目录绑定、原文不变，拒绝重复、非脚本、声明、链接和越界路径', async t => {
  const { op, stop, mount } = await host(t)
  const [{root}] = await op('list')
  const path = 'src/utils/已有 脚本.ts'
  const text = `export default async event => ({...event,text:'ok'})`
  await writeFile(join(root,path),text)
  await symlink(join(root,path), join(root,'link.ts'))
  const bind = path => op('bind',{event:input.type,name:'复用',path})
  for (const invalid of ['../out.ts','/root.ts','src/../foo.ts','sdk/index.d.ts','package.json','link.ts','missing.ts']) {
    await assert.rejects(bind(invalid))
  }
  const {catalog, entry} = await bind(path)
  assert.equal(entry,path)
  assert.equal(catalog[0].hooks[0].enabled,true)
  await assert.rejects(bind(path),/已使用/)
  await op('workspace',{enabled:true})
  stop(); mount()
  assert.equal((await op('compose',{event:submission()})).text,'ok')
  await op('unlink',{hookId:catalog[0].hooks[0].id})
  assert.equal((await op('read',{path})).text,text)
})


test('文件操作：新建、同名复制、剪切目录、删除及绑定同步，不接受越界和符号链接', async t => {
  const {id,op,add} = await host(t)
  const action = params => op('files',{action:{id,...params}})
  const file = await add(input.type,'script')
  await action({kind:'new',folder:'',name:'demo',directory:true})
  await action({kind:'new',folder:'demo',name:'notes.md',directory:false})
  await assert.rejects(action({kind:'new',folder:'',name:'src/../../outside.ts',directory:false}))
  await assert.rejects(action({kind:'new',folder:'../',name:'a.ts',directory:false}))
  await symlink(dirname(file.absolutePath),join(dirname(file.absolutePath),'../link'))
  await assert.rejects(action({kind:'new',folder:'src/link',name:'a.ts',directory:false}))
  const copy = await action({kind:'copy',path:file.path,directory:false,to:id,folder:'src/hooks'})
  assert.equal(copy.path,'src/hooks/script 副本.ts')
  assert.equal((await op('read',{path:copy.path})).text,file.text)
  const move = {kind:'move',path:'src/hooks',directory:true,to:id,folder:'demo'}
  await assert.rejects(action({...move,folder:move.path}),/子目录/)
  const result = await action(move)
  assert.equal(result.catalog[0].hooks[0].entry,'demo/hooks/script.ts')
  await assert.rejects(op('read',{path:file.path}))
  const removed = await action({kind:'delete',path:'demo',directory:true})
  assert.equal(removed.catalog[0].hooks.length,0)
  assert.ok(!(await op('tree')).some(f => f.path.startsWith('demo')))
})
