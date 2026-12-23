import assert from 'node:assert/strict'
import { mkdtemp, realpath, rm } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { tmpdir } from 'node:os'
import { EventEmitter, on } from 'node:events'
import { apply, name } from '../../../lib/index.js'

export { name }
export async function host(t, services={}) {
  if (!('sandbox' in services)) services.sandbox={async confine(argv,policy) {
    assert.equal(policy.mode,'read-only')
    assert.ok(argv.includes('--permission'))
    return {argv}
  }}
  const root = await realpath(tmpdir())
  const home = await mkdtemp(join(root, 'event-scripts-test-'))
  const before = process.env.DSH_HOME
  process.env.DSH_HOME = home
  const listeners = new Map(), clean = [], warnings = [], bus = new EventEmitter()
  let handle
  const ctx = {
    ...services, get: key => services[key],
    connection: { fetch: { register(route) { handle = route.fetch; return () => { handle = undefined } } } },
    logger: { info:()=>{}, error:()=>{}, warn: message => { warnings.push(message); bus.emit('warn', message) } },
    effect: f => clean.push(f()), inject: (keys, f) => {if (keys.every(key=>ctx[key])) f(ctx)},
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
  const notices = (query='') => handle(new Request('http://localhost/api/' + name + query, {headers:{accept:'text/event-stream'}}))
  const enable=async(target=id)=>{
    const {catalog}=await op('workspace',{id:target,enabled:true})
    const workspace=catalog.find(w=>w.id===target)
    assert.equal(workspace.enabled,true,JSON.stringify({warnings,hooks:workspace.hooks}))
    return workspace
  }
  return { id, home, op, add, enable, stop, mount, listeners, warnings, bus, notices, services }
}

export async function bindSource(h,type,name,body) {
  const file=await h.add(type,name)
  const text=[
    "import { Content, type Handler } from 'dsh-event-scripts'",
    `const handler: Handler<'${type}'> = async (event, ctx) => {`,
    ...body, '}', 'export default handler',
  ].join('\n')
  await h.op('save',{path:file.path,revision:file.revision,text})
  return file
}

// Marker shares the observation queue. Keep a listener installed through the whole mutation.
export async function observeThrough(h) {
  await bindSource(h,'workspace.renamed','barrier',[`ctx.get_run().log.warn(event.name)`])
  await h.enable()
  return async ()=>{
    const marker=crypto.randomUUID()
    const feed=on(h.bus,'warn',{signal:AbortSignal.timeout(20000)})
    try {
      await h.op('rename',{name:marker})
      for await (const [line] of feed) if (line.endsWith(marker)) break
    } finally {await feed.return()}
    return h.warnings.filter(l=>!l.includes(' / barrier: ')).map(l=>l.slice(l.indexOf(' / ')+3))
  }
}
