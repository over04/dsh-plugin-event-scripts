import { recipe } from '../../shared/templates.js'
import { randomUUID } from 'node:crypto'
import { writeFile } from 'node:fs/promises'
import { entryFor, type Change, type Hook } from '../../shared/protocol.js'
import { writable } from '../../shared/events.js'
import type { WorkspaceDisk, Definition } from './disk.js'

function template(event: Hook['event']) {
  const body = event==='command.invoked' ? '  return null' : writable(event) ? '  return event' : '  ctx.get_run().log.info(event.type)'
  return [
    "import type { Handler } from 'dsh-event-scripts'", '',
    `const handler: Handler<'${event}'> = async (event, ctx) => {`,
    body, '}', '', 'export default handler', '',
  ].join('\n')
}

export function definition(id:string, all:Definition[]) {
  const item = all.find(w => w.id === id)
  if (!item) throw Error('工作区不存在或已移除')
  return item
}

/** Mutates only the isolated draft. Publish the draft after the index write succeeds. */
export class Bindings {
  constructor(private disk:WorkspaceDisk) {}
  async apply(action: Change, next:Definition[]) {
    const id = action.op === 'create' ? randomUUID() : action.id
    let entry: string | undefined
    let createdFile: string | undefined
    if (action.op === 'create' || action.op === 'rename') {
      if (next.some(w => w.id !== id && w.name === action.name)) throw Error('工作区名称已存在')
      if (action.op === 'create') {
        await this.disk.init(id)
        next.push({ id, name: action.name, enabled:false, hooks: [] })
      } else definition(id, next).name = action.name
    } else {
      const ws = definition(id, next)
      const { hooks } = ws
      let commandName:string|undefined
      if ((action.op==='add'||action.op==='bind'||action.op==='edit') && action.event==='command.invoked') {
        commandName=action.commandName
        if (!commandName) throw Error('脚本命令需要命令名称')
        const other=action.op==='edit'?action.hookId:undefined
        if (next.some(w=>w.hooks.some(h=>h.id!==other&&h.commandName===commandName))) throw Error('命令名称已绑定')
      }
      if (action.op === 'workspace') {
        ws.enabled = action.enabled
      } else if (action.op === 'add' || action.op === 'bind') {
        entry = action.op === 'add' ? entryFor(action.filename) : action.path
        if (hooks.some(h => h.entry === entry)) throw Error('入口文件名已使用')
        if (action.op === 'bind') {
          await this.disk.read(id, entry)
        } else {
          const path = await this.disk.resolve(id, entry, true)
          try { await writeFile(path, action.template?recipe(action.template,action.event):template(action.event), { flag: 'wx', mode: 0o600 }) }
          catch (error) {
            if (error instanceof Error && 'code' in error && error.code === 'EEXIST') throw Error('文件已存在，入口文件名不能重复')
            throw error
          }
          createdFile = path
        }
        const hook = { id: randomUUID(), entry, name: action.name, event: action.event, ...(commandName?{commandName}:{}), enabled: true }
        hooks.push(hook)
        ws.enabled=false
      } else {
        const item = hooks.find(h => h.id === action.hookId)
        if (!item) throw Error('Hook 不存在或已移除')
        if (action.op === 'edit') {
          if (item.event!==action.event) ws.enabled=false
          if (action.path && action.path!==item.entry) {
            if (hooks.some(h=>h.entry===action.path)) throw Error('入口文件名已使用')
            await this.disk.read(id,action.path); item.entry=action.path; ws.enabled=false
          }
          if (action.enabled!==undefined) item.enabled=action.enabled
          if (action.rules) item.rules=action.rules
          if (action.settings) item.settings=action.settings
          if (item.commandName!==commandName || action.settings || action.rules) ws.enabled=false
          delete item.error
          item.name=action.name; item.event=action.event; item.commandName=commandName
        }
        else if (action.op === 'enable') {
          item.enabled = action.enabled
          if (item.enabled) delete item.error
        } else hooks.splice(hooks.indexOf(item), 1)
      }
    }
    return {id,entry,createdFile}
  }
}
