import { test } from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { host, bindSource } from '../fixtures/workspace.mjs'
import { input, submission } from '../fixtures/agent.mjs'

test('Node 子进程禁止读写项目文件和启动其他进程', async t => {
  const h = await host(t)
  await bindSource(h, input.type, 'sandbox', [
    "const { readFileSync, writeFileSync } = await import('node:fs')",
    "const { spawnSync } = await import('node:child_process')",
    "const file = ctx.get_run().hook.workspace.root.path + '/package.json'",
    "for (const op of [() => readFileSync(file), () => writeFileSync(file + '.probe', 'x'), () => spawnSync(process.execPath, ['--version'])]) {",
    "  try { op(); return null } catch (e) { if ((e as NodeJS.ErrnoException).code !== 'ERR_ACCESS_DENIED') throw e }",
    '}',
    "return { ...event, text: 'isolated' }",
  ])
  await h.enable()
  assert.equal((await h.op('compose', { event: submission() })).text, 'isolated', JSON.stringify(h.warnings))
})

test('编辑期间取消正在执行的 Hook，原始会话输入不被拦截', async t => {
  const h = await host(t)
  const file = await bindSource(h, input.type, 'waiting', [
    "ctx.get_run().log.warn('ready'); await new Promise(() => {}); return null",
  ])
  await h.enable()
  const ready = once(h.bus, 'warn', { signal: AbortSignal.timeout(5000) })
  const pending = h.op('compose', { event: submission() })
  await ready
  const current = await h.op('read', { path: file.path })
  await h.op('save', { ...current, text: 'export default async () => null' })
  assert.equal((await pending).text, input.text)
  assert.equal((await h.op('list'))[0].enabled, false)
})
