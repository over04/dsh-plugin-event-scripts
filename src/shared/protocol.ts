import { z } from 'zod'
import { validPart } from './path.js'
import { eventNames } from './events.js'
export { events } from './events.js'

export const plugin = 'dsh-plugin-event-scripts'
export const endpoint = '/api/' + plugin
export const notice = z.object({ level:z.enum(['info','success','warning','error']), text:z.string().min(1).max(500),
  holdMs:z.number().min(500).max(10000).optional() })
export type Notice = z.infer<typeof notice>
// Script toasts never signal a workspace lifecycle change.
export const delivery = notice.extend({ sessionId:z.string().nullable(),script:z.literal(true).optional() })
const id = z.uuid()
const name = z.string().trim().min(1, '名称不能为空').max(80, '名称最多 80 个字符').regex(/^[^\x00-\x1f]+$/, '名称中不能包含控制字符')
const event = z.enum(eventNames)
export const logLevel = z.enum(['info','warn','error'])
export const logLimit = 5000
export const logRecord = z.object({
  repeats:z.int().optional(),seq:z.int().positive(), time:z.number(), level:logLevel, text:z.string().max(4096),
  workspaceId:id, workspace:name, hookId:id, hook:name, entry:z.string(), event,
  sessionId:z.string().optional(), source:z.enum(['script','runtime','compile']),
})
export type LogRecord = z.infer<typeof logRecord>
export const logFrame = z.object({limit:z.number().optional(),overflow:z.number().optional(),reset:z.boolean(), records:z.array(logRecord).max(logLimit)})
export const filename = z.string().trim().transform(s => s.replace(/\.ts$/i, '')).pipe(
  z.string().max(80, '文件名最多 80 个字符').regex(/^[\p{L}\p{N}_-][\p{L}\p{N}_.-]*$/u, '文件名仅支持文字、数字、下划线、短横线和非首位的点号')
    .refine(s => !/\.(?:d|ts)?$/i.test(s) && !/^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(s), '文件名不可用'))
export const entryFor = (stem: string) => `src/hooks/${stem}.ts`
const path = z.string().min(1).max(800)
const folder = z.string().max(800)
const item = z.object({ id, path, directory:z.boolean() })
export type FileItem = z.infer<typeof item>
const fileAction = z.discriminatedUnion('kind', [
  z.object({kind:z.literal('new'),id,folder,name:z.string().trim().min(1).max(180),directory:z.boolean()}),
  item.extend({kind:z.literal('delete')}),
  item.extend({kind:z.enum(['copy','move']),to:id,folder}),
])
export type FileAction = z.infer<typeof fileAction>
export const isEntry = (value: string) => /\.m?ts$/.test(value) && !/\.d\.m?ts$/i.test(value) && value.split('/').every(validPart)
const entry = path.refine(isEntry, '请选择工作区内的 TypeScript 脚本')
const commandName=z.string().trim().regex(/^[a-z][a-z0-9_-]{0,47}$/, '命令名称仅支持小写字母、数字、短横线和下划线').optional()
export const rules=z.object({sessions:z.array(z.string()),projects:z.array(z.string()),models:z.array(z.string()),providers:z.array(z.string()),
  presets:z.array(z.string()),excludeAgents:z.boolean(),humanOnly:z.boolean(),failLimit:z.int().min(0).max(100)})
export const values=z.record(z.string().regex(/^[a-z][a-z0-9_]*$/i),z.union([z.boolean(),z.number(),z.string().max(1024)]))
export const hook = z.strictObject({ id, name, event, commandName, enabled: z.boolean(), entry, error: z.string().optional(),
  rules:rules.optional(),settings:values.optional() })
  .refine(h => (h.event === 'command.invoked') === !!h.commandName, '命令绑定格式无效')
export const labels=z.object({group:z.string().max(60),favorite:z.boolean(),color:z.string().regex(/^#[a-f0-9]{6}$/i),tags:z.array(z.string().max(60)).max(20),icon:z.string().max(12)})
export const workspace = z.strictObject({ id, name, enabled: z.boolean(), hooks: z.array(hook), labels:labels.optional() })
export const registry = z.array(workspace)
export const catalog = z.array(workspace.extend({ root: z.string(), revision:z.string().optional(), reason:z.string().optional(), stale:z.boolean().optional(),edited:z.number().optional(),triggered:z.number().optional(),verified:z.string().optional(), active:z.string().optional(), pending:z.string().optional() }))
export type Workspace = z.infer<typeof catalog>[number]
export type Hook = z.infer<typeof hook>
const text = z.string().max(1024 * 1024)
export const tree = z.array(z.object({ path, directory: z.boolean() }))
export type Tree = z.infer<typeof tree>
export const file = z.object({ path, absolutePath: z.string(), text, revision: z.string() })
export type ScriptFile = z.infer<typeof file>
export const enter = z.object({ type: z.literal('input.enter'), sessionId: z.string().min(1).max(512),
  timestamp: z.number(), text, mode: z.enum(['queue', 'steer']), attachmentCount: z.int().nonnegative() })
export const composition=z.union([z.object({text,mode:z.enum(['queue','steer'])}),z.object({ticket:id})]).nullable()
const expected=z.string().length(64).optional()
export const command = z.discriminatedUnion('op', [
  z.object({ op: z.literal('manage'), data:z.unknown() }),
  z.object({ op: z.literal('list') }),
  z.object({ op: z.literal('clearLogs') }),
  z.object({ op: z.literal('files'), action:fileAction }),
  z.object({ op: z.literal('create'), name }),
  z.object({ op: z.literal('rename'), id, name, expected }),
  z.object({ op: z.literal('workspace'), id, expected, enabled: z.boolean() }),
  z.object({ op: z.literal('add'), id, expected, event, commandName, name, filename, template:z.string().max(32).optional() }),
  z.object({ op: z.literal('bind'), id, expected, event, commandName, name, path: entry }),
  z.object({ op: z.literal('edit'), id, expected, hookId: id, name, event, commandName, path:entry.optional(), enabled:z.boolean().optional(), rules:rules.optional(),settings:values.optional() }),
  z.object({ op: z.literal('enable'), id, expected, hookId: id, enabled: z.boolean() }),
  z.object({ op: z.literal('unlink'), id, expected, hookId: id }),
  z.object({ op: z.literal('tree'), id }),
  z.object({ op: z.literal('read'), id, path }),
  z.object({ op: z.literal('save'), id, path, revision: z.string().length(64), text }),
  z.object({op:z.literal('compose'),event:enter.extend({type:z.literal('input.beforeSubmit'),submissionId:id,source:z.enum(['enter','button'])})}),
  z.object({op:z.literal('commit'),sessionId:z.string().min(1).max(512),ticket:id}),
])
export type Command = z.input<typeof command>
export type Change = Exclude<z.output<typeof command>, {op: 'manage' | 'list' | 'tree' | 'read' | 'save' | 'compose' | 'commit' | 'clearLogs' | 'files'}>
export const fileResult = z.object({ catalog, path:path.optional() })
export const cleared = z.literal(true)
export const changeResult = z.object({ catalog, id, entry: z.string().optional() })
export const problem = (error: unknown) => error instanceof Error ? error.message : String(error)
