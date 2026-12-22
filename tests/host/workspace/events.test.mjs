import { test } from 'node:test'
import assert from 'node:assert/strict'
import { host, bindSource, observeThrough } from '../fixtures/workspace.mjs'

test('工作区事件的目标目录与脚本自身目录分别可读',async t=>{
  const h=await host(t)
  await bindSource(h,'workspace.created','inspect',[
    `const ws=ctx.get_workspace(),self=ctx.get_run().hook.workspace`,
    `const targets=await ws.root.list()`,
    `if (!targets.some(f=>f.path==='package.json')) throw Error('empty')`,
    `const target=await (await ws.root.get_file('package.json')).read_text()`,
    `const own=await (await self.root.get_file('package.json')).read_text()`,
    `if (ws.id===self.id || !target.includes(ws.id) || !own.includes(self.id)) throw Error('scope')`,
    `ctx.get_run().log.warn(event.workspaceId)`,
  ])
  const drain=await observeThrough(h)
  const {id}=await h.op('create',{name:'目标'})
  assert.deepEqual(await drain(),['inspect: '+id])
})

test('删除文件及上层目录只为实际移除的绑定各发布一次解绑',async t=>{
  const h=await host(t)
  await bindSource(h,'hook.unbound','unbound',[`ctx.get_run().log.warn(event.hookId+':'+event.entry)`])
  const drain=await observeThrough(h)
  const {id}=await h.op('create',{name:'目标'})
  const add=async filename=>{
    const {catalog}=await h.op('add',{id,event:'input.enter',filename,name:filename})
    return catalog.find(w=>w.id===id).hooks.at(-1)
  }
  const a=await add('a'), b=await add('b'), c=await add('c')
  const remove=(path,directory=false)=>h.op('files',{action:{id,kind:'delete',path,directory}})
  await assert.rejects(remove('src/hooks/none.ts'))
  await remove(a.entry)
  await remove('src/hooks',true)
  assert.deepEqual(await drain(),[a,b,c].map(item=>'unbound: '+item.id+':'+item.entry))
})
