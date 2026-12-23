import { randomUUID } from 'node:crypto'
import { parseArgs } from 'node:util'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'
import { lstat, mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises'

const data = resolve(
  process.env.DSH_HOME?.trim() || join(homedir(), '.dsh'),
  'data',
  'dsh-plugin-event-scripts',
)
const index = join(data, 'projects.json')
const sdk = join(data, 'node_modules/dsh-event-scripts/index.d.ts')
const root = (w) => join(data, 'workspaces', w.id)
const asset = (file) => readFile(new URL(`../assets/${file}.txt`, import.meta.url), 'utf8')
const create = (file, text) => writeFile(file, text, { flag: 'wx', mode: 0o600 })

const usage = {
  list: ['workspace'],
  create: ['workspace'],
  rename: ['workspace', 'name'],
  add: ['workspace', 'hook', 'event', 'file', 'command'],
  bind: ['workspace', 'hook', 'event', 'file', 'command'],
  edit: ['workspace', 'hook', 'hook-id', 'name', 'event', 'file', 'command', 'enabled'],
  unbind: ['workspace', 'hook', 'hook-id'],
}

const help = [
  '用法：node scripts/event-scripts.mjs --action <操作> [具名参数]',
  '',
  '工作区',
  '  list     列出工作区，可用 --workspace 筛选',
  '  create   用 --workspace 指定要创建的工作区',
  '  rename   用 --workspace 定位工作区，用 --name 改名',
  '',
  'Hook',
  '  add      新建脚本并绑定事件',
  '  bind     将已有脚本绑定到事件',
  '  edit     只修改指定字段',
  '  unbind   移除绑定，保留脚本文件',
  '',
  '定位参数',
  '  --workspace  工作区名称',
  '  --hook       Hook 名称；编辑或解绑时填写当前名称',
  '  --hook-id    同名时用 ID 代替 --hook',
  '',
  '设置参数',
  '  --name       修改后的名称',
  '  --event      监听的事件',
  '  --file       add 填文件名；bind 和 edit 填已有文件的相对路径',
  '  --command    斜杠命令名，仅用于 command.invoked。例如 review 对应 /review',
  '  --enabled    true 启用，false 停用',
  '',
  '示例：修改 Hook 名称',
  '  node scripts/event-scripts.mjs \\',
  '    --action edit \\',
  '    --workspace "写作" \\',
  '    --hook "检查输入" \\',
  '    --name "提交检查"',
].join('\n')

const valid = (s) => s && s === s.trim() && s.length <= 80 && !/[\x00-\x1f]/.test(s)

async function replace(file, body) {
  const tmp = `${file}.${randomUUID()}.tmp`
  await create(tmp, body)
  try {
    await rename(tmp, file)
  } catch (error) {
    await unlink(tmp)
    throw error
  }
}

async function catalog() {
  try {
    if (!(await lstat(index)).isFile()) throw Error('工作区索引不是普通文件')
    const items = JSON.parse(await readFile(index, 'utf8'))
    if (
      !Array.isArray(items) ||
      items.some(
        (w) =>
          !/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(w.id) ||
          !Array.isArray(w.hooks),
      )
    )
      throw Error('工作区索引格式错误')
    return items
  } catch (error) {
    if (error.code === 'ENOENT') return []
    throw error
  }
}

async function directory(path) {
  if (!(await lstat(path)).isDirectory()) throw Error(`不是普通目录：${path}`)
  return path
}

async function init(w) {
  const dir = root(w)
  await mkdir(dir, { mode: 0o700 })
  for (const part of ['src/hooks', 'src/utils', 'sdk'])
    await mkdir(join(dir, part), { recursive: true, mode: 0o700 })
  await create(join(dir, 'package.json'), (await asset('package.json')).replace('<id>', w.id))
  await create(join(dir, 'tsconfig.json'), await asset('tsconfig.json'))
  await create(join(dir, 'sdk/bindings.d.ts'), await asset('bindings.d.ts'))
  await create(join(dir, '.npmrc'), 'cache=.npm-cache\n')
  await create(join(dir, '.gitignore'), 'node_modules/\ndist/\n.npm-cache/\n')
}

async function commitHooks(w, save) {
  const bindings = join(await directory(join(root(w), 'sdk')), 'bindings.d.ts')
  if (!(await lstat(bindings)).isFile()) throw Error('找不到绑定声明')
  const previous = await readFile(bindings, 'utf8')
  const header = (await asset('bindings.d.ts')).trimEnd()
  const lines = w.hooks.map((h, i) => {
    const path = JSON.stringify('../' + h.entry)
    return `export type Hook${i} = Check<Handler<'${h.event}'>, typeof import(${path}).default>`
  })
  await replace(bindings, [header, ...lines, ''].join('\n'))
  try {
    await save()
  } catch (error) {
    await replace(bindings, previous)
    throw error
  }
}

function selectHook(w, args) {
  const id = args['hook-id']
  if ((id === undefined) === (args.hook === undefined))
    throw Error('请用 --hook 或 --hook-id 指定一个 Hook')
  const matches = w.hooks.filter((h) =>
    id === undefined ? h.name === args.hook : h.id === id,
  )
  if (!matches.length) throw Error('找不到指定的 Hook')
  if (matches.length > 1) throw Error('有多个同名 Hook，请用 --hook-id 指定')
  return matches[0]
}

async function changeHook(w, args, all, save) {
  const op = args.action
  const old = op === 'edit' || op === 'unbind' ? selectHook(w, args) : undefined
  const dir = await directory(root(w))
  if (op === 'unbind') {
    w.hooks.splice(w.hooks.indexOf(old), 1)
    w.enabled = false
    await commitHooks(w, save)
    return { unbound: old.id, entry: join(dir, old.entry) }
  }
  const name = old ? (args.name ?? old.name) : args.hook
  const event = args.event ?? old?.event
  const file = args.file ?? old?.entry
  if (!valid(name) || !event || !file) throw Error(help)
  if (args.enabled !== undefined && !['true', 'false'].includes(args.enabled))
    throw Error('--enabled 请填 true 或 false')
  const commandName =
    args.command ?? (event === 'command.invoked' ? old?.commandName : undefined)
  const types = await readFile(sdk, 'utf8')
  const events = types.match(/export interface EventData\s*\{([\s\S]*?)\n\}/)?.[1] ?? ''
  if (!events.includes(`'${event}':`) || !/^[a-zA-Z]+[.][a-zA-Z]+$/.test(event))
    throw Error('请根据 SDK 指定有效事件')
  if (event === 'command.invoked') {
    if (!/^[a-z][a-z0-9_-]{0,47}$/.test(commandName ?? ''))
      throw Error('请指定不含 / 的命令名')
    if (all.some((p) => p.hooks.some((h) => h !== old && h.commandName === commandName)))
      throw Error('命令名称已绑定')
  } else if (commandName !== undefined) throw Error('该事件不需要命令名')
  const fresh = op === 'add'
  const stem = file.replace(/\.ts$/i, '')
  if (
    fresh &&
    (!/^[\p{L}\p{N}_-][\p{L}\p{N}_.-]{0,79}$/u.test(stem) || /\.(d|ts)?$/i.test(stem))
  )
    throw Error('请指定有效的文件名')
  const entry = fresh ? `src/hooks/${stem}.ts` : file
  const parts = entry.split('/')
  if (
    !/\.m?ts$/.test(entry) ||
    /\.d\.m?ts$/.test(entry) ||
    parts.some(
      (p) => !p || p.startsWith('.') || p === 'node_modules' || /[\\:\x00-\x1f]/.test(p),
    )
  )
    throw Error('请输入工作区内的 TypeScript 相对路径')
  if (w.hooks.some((h) => h !== old && h.entry === entry)) throw Error('入口已绑定')
  let parent = dir
  for (const part of parts.slice(0, -1)) parent = await directory(join(parent, part))
  const target = join(dir, entry)
  if (fresh) {
    const writable = types
      .match(/export type Editable = (.*)/)?.[1]
      .includes("'" + event + "'")
    const body =
      event === 'command.invoked'
        ? 'return null'
        : writable
          ? 'return event'
          : 'ctx.get_run().log.info(event.type)'
    const source = [
      "import type { Handler } from 'dsh-event-scripts'",
      '',
      `const handler: Handler<'${event}'> = async (event, ctx) => {`,
      `  ${body}`,
      '}',
      '',
      'export default handler',
      '',
    ]
    await create(target, source.join('\n'))
  } else {
    const stat = await lstat(target)
    if (!stat.isFile() || stat.nlink !== 1 || stat.size > 1048576)
      throw Error('请选择不超过 1 MiB 的普通文件')
  }
  const binding = old ?? { id: randomUUID(), enabled: true }
  const changed = !old || old.entry !== entry || old.event !== event
  Object.assign(binding, { name, event, entry })
  if (commandName) binding.commandName = commandName
  else delete binding.commandName
  if (args.enabled !== undefined) binding.enabled = args.enabled === 'true'
  if (changed || args.enabled !== undefined || args.command !== undefined)
    delete binding.error
  if (!old) w.hooks.push(binding)
  if (changed || args.enabled !== undefined || args.command !== undefined) w.enabled = false
  try {
    if (changed) await commitHooks(w, save)
    else await save()
  } catch (error) {
    if (fresh) await unlink(target)
    throw error
  }
  return { entry: target, hook: binding }
}

function parseOptions(args) {
  const flags = new Set(['action', ...Object.values(usage).flat()])
  const options = Object.fromEntries([...flags].map((key) => [key, { type: 'string' }]))
  const { values, tokens } = parseArgs({
    args,
    strict: true,
    allowPositionals: false,
    tokens: true,
    options: { ...options, help: { type: 'boolean' } },
  })
  if (values.help) return values

  const op = values.action
  if (!Object.hasOwn(usage, op)) throw Error(help)
  const allowed = new Set(['action', ...usage[op]])
  for (const token of tokens) {
    if (token.kind === 'option' && !allowed.delete(token.name)) {
      throw Error(`不适用或重复的参数：--${token.name}`)
    }
  }
  if (
    op === 'edit' &&
    !['name', 'event', 'file', 'command', 'enabled'].some((key) => key in values)
  ) {
    throw Error('请指定要修改的内容')
  }
  return values
}

async function main(args) {
  const values = parseOptions(args)
  if (values.help) return console.log(help)
  const { action: op, workspace } = values
  const all = await catalog()
  const w = all.find((p) => p.name === workspace)
  if (op === 'list' && workspace === undefined)
    return { workspaces: all.map((w) => ({ ...w, root: root(w) })) }
  if (!valid(workspace)) throw Error('请用 --workspace 指定工作区名称')
  const save = () => replace(index, JSON.stringify(all, null, 2) + '\n')
  if (op === 'create') {
    if (w) throw Error('工作区已存在')
    await mkdir(join(data, 'workspaces'), { recursive: true, mode: 0o700 })
    await directory(join(data, 'workspaces'))
    const item = { id: randomUUID(), name: workspace, enabled: false, hooks: [] }
    await init(item)
    all.push(item)
    await save()
    return { root: root(item), sdk }
  }
  if (!w) throw Error('找不到指定的工作区')
  if (op === 'list') return { workspaces: [{ ...w, root: root(w) }] }
  if (op === 'rename') {
    const next = values.name
    if (!valid(next)) throw Error('请用 --name 指定新名称')
    if (all.some((p) => p !== w && p.name === next)) throw Error('工作区已存在')
    w.name = next
    await save()
    return { id: w.id, name: w.name, root: root(w), sdk }
  }
  await directory(join(data, 'workspaces'))
  return { root: root(w), sdk, ...(await changeHook(w, values, all, save)) }
}

try {
  const result = await main(process.argv.slice(2))
  if (result) console.log(JSON.stringify(result, null, 2))
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
