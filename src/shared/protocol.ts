import { z } from 'zod'
import { validPart } from './path.js'
import type { ScriptEvent } from './hooks.js'

export const plugin = 'dsh-plugin-event-scripts'
export const endpoint = '/api/' + plugin
export const notice = z.object({ level:z.enum(['info','success','warning','error']), text:z.string().min(1).max(500),
  holdMs:z.number().min(500).max(10000).optional() })
export type Notice = z.infer<typeof notice>
// Only the host can send a global (session-independent) compilation notice.
export const delivery = notice.extend({ sessionId:z.string().nullable() })
export const events = {
  'input.enter': { label: '用户输入回车', handler: 'InputEnterHandler' },
  'prompt.beforeSend': { label: '提示词发送前', handler: 'PromptBeforeSendHandler' },
  'prompt.afterSend': { label: '提示词发送后', handler: 'PromptAfterSendHandler' },
} satisfies Record<ScriptEvent['type'], { label: string; handler: string }>

const id = z.uuid()
const name = z.string().trim().min(1, '名称不能为空').max(80, '名称最多 80 个字符').regex(/^[^\x00-\x1f]+$/, '名称中不能包含控制字符')
const event = z.enum(['input.enter', 'prompt.beforeSend', 'prompt.afterSend'])
export const filename = z.string().trim().transform(s => s.replace(/\.ts$/i, '')).pipe(
  z.string().max(80, '文件名最多 80 个字符').regex(/^[\p{L}\p{N}_-][\p{L}\p{N}_.-]*$/u, '文件名仅支持文字、数字、下划线、短横线和非首位的点号')
    .refine(s => !/\.(?:d|ts)?$/i.test(s) && !/^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(s), '文件名不可用'))
export const entryFor = (stem: string) => `src/hooks/${stem}.ts`
const path = z.string().min(1).max(800)
export const isEntry = (value: string) => /\.m?ts$/.test(value) && !/\.d\.m?ts$/i.test(value) && value.split('/').every(validPart)
const entry = path.refine(isEntry, '请选择工作区内的 TypeScript 脚本')
const hook = z.object({ id, name, event, enabled: z.boolean(), entry, error: z.string().optional() })
const workspace = z.object({ id, name, enabled: z.boolean().default(true), hooks: z.array(hook) })
export const registry = z.array(workspace)
export const catalog = z.array(workspace.extend({ root: z.string() }))
export type Workspace = z.infer<typeof catalog>[number]
export type Hook = z.infer<typeof hook>
const text = z.string().max(1024 * 1024)
export const tree = z.array(z.object({ path, directory: z.boolean() }))
export type Tree = z.infer<typeof tree>
export const file = z.object({ path, absolutePath: z.string(), text, revision: z.string() })
export type ScriptFile = z.infer<typeof file>
export const enter = z.object({ type: z.literal('input.enter'), sessionId: z.string().min(1).max(512),
  timestamp: z.number(), text, mode: z.enum(['queue', 'steer']), attachmentCount: z.int().nonnegative() })
export const command = z.discriminatedUnion('op', [
  z.object({ op: z.literal('list') }),
  z.object({ op: z.literal('create'), name }),
  z.object({ op: z.literal('rename'), id, name }),
  z.object({ op: z.literal('workspace'), id, enabled: z.boolean() }),
  z.object({ op: z.literal('add'), id, event, name, filename }),
  z.object({ op: z.literal('bind'), id, event, name, path: entry }),
  z.object({ op: z.literal('edit'), id, hookId: id, name, event }),
  z.object({ op: z.literal('enable'), id, hookId: id, enabled: z.boolean() }),
  z.object({ op: z.literal('unlink'), id, hookId: id }),
  z.object({ op: z.literal('tree'), id }),
  z.object({ op: z.literal('read'), id, path }),
  z.object({ op: z.literal('save'), id, path, revision: z.string().length(64), text }),
  z.object({ op: z.literal('enter'), event: enter }),
])
export type Command = z.input<typeof command>
export type Change = Exclude<z.output<typeof command>, {op: 'list' | 'tree' | 'read' | 'save' | 'enter'}>
export const changeResult = z.object({ catalog, id, entry: z.string().optional() })
export const problem = (error: unknown) => error instanceof Error ? error.message : String(error)
