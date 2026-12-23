import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { host } from '../fixtures/workspace.mjs'
import { input, submission } from '../fixtures/agent.mjs'

test('多文件与 npm 依赖一起编译，依赖出错时整个项目保持关闭', async t => {
  const { op, add, enable } = await host(t)
  const [{ root }] = await op('list')
  const pkg = join(root, 'node_modules/local-lib')
  await mkdir(pkg, { recursive: true })
  await writeFile(join(pkg, 'package.json'), JSON.stringify({name:'local-lib', main:'index.js', types:'index.d.ts'}))
  await writeFile(join(pkg, 'index.d.ts'), 'declare const value: string; export = value')
  await writeFile(join(pkg, 'index.js'), "module.exports = 'npm'")
  const helper = join(root, 'src/utils/label.ts')
  const entry = await add(input.type, 'main')
  await writeFile(entry.absolutePath, "import { label } from '../utils/label.js'; export default async e => ({...e, text: label})")
  await writeFile(helper, 'export const label: string = 123')
  const { catalog: [failed] } = await op('workspace', { enabled: true })
  assert.equal(failed.enabled, false)
  assert.match(failed.hooks[0].error, /label.ts/)

  await writeFile(helper, "import value from 'local-lib'; export const label = value + '-ok'")
  await enable()
  assert.equal((await op('compose', { event: submission() })).text, 'npm-ok')
})

test('外部修改自动关闭工作区，保留 Hook 开关，手动开启后才使用新代码', { timeout: 15000 }, async t => {
  const { op, add, enable, notices } = await host(t)
  const entry = await add(input.type, 'main', "return {...event, text: 'old'}")
  await add(input.type, 'off', 'return null')
  const [ws] = await op('list')
  await op('enable', { hookId: ws.hooks[1].id, enabled: false })
  await enable()
  const stream = (await notices()).body.getReader()
  t.after(() => stream.cancel())
  await stream.read() // SSE connected
  await writeFile(entry.absolutePath, "export default async e => ({...e, text: 'new'})")
  await stream.read()
  const [closed] = await op('list')
  assert.equal(closed.enabled, false)
  assert.deepEqual(closed.hooks.map(h => h.enabled), [true, false])
  assert.equal((await op('compose', { event: submission() })).text, input.text)
  await enable()
  assert.equal((await op('compose', { event: submission() })).text, 'new')
})
