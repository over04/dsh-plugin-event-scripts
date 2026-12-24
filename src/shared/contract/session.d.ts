import type { Collection, StorageOwner } from './storage.js'
import type { Project } from './workspace.js'
import type { Attachment, Content, Part, Quote, WorkingDirectory } from './content.js'
import type { ModelRef, Usage } from './models.js'
import type { Mode } from './events.js'

/** 可用命令的本地描述，prepare 只构造调用数据，不执行命令。 */
export interface Command {
  readonly name:string; readonly description:string; readonly accepts_attachments:boolean
  prepare(raw_input:string,attachments?:readonly Attachment[]):CommandCall
}
/** 准备好的命令及参数和附件。 */
export interface CommandCall {
  readonly kind:'command'; readonly command:Command; readonly raw_input:string; readonly attachments:readonly Attachment[]
}
/** parse 解析已注册命令；不认识的命令返回 null。 */
export interface CommandCatalog extends Collection<string,Command> { parse(line:string):Promise<CommandCall | null> }
/** 会话视图使用 kind 区分独立会话与项目会话。 */
interface SessionBase extends StorageOwner {
  readonly cwd:WorkingDirectory | null
  readonly commands:CommandCatalog
  readonly id:string; readonly selected_model:ModelRef | null; readonly usage:Usage
  readonly context:{readonly limit_tokens:number | null}
  readonly turns:Collection<number,Turn>; readonly messages:Collection<string,Message>
}
/** 通过 kind === "project" 收窄后可直接访问所属项目。 */
export interface ProjectSession extends SessionBase { readonly kind:'project'; readonly project:Project }
/** 未加入任何项目的独立会话。 */
export interface StandaloneSession extends SessionBase { readonly kind:'standalone'; readonly project?:never }
/** 触发会话；历史由当前步骤可见的宿主记录构造。 */
export type Session = ProjectSession | StandaloneSession
/** 一个用户轮次可能包含多个工具续步。 */
export interface Turn {
  readonly number:number; readonly session:Session; readonly usage:Usage; readonly steps:Collection<number,Step>
}
/** 一个步骤的用量汇总其所有请求尝试（含重试）。 */
export interface Step {
  readonly number:number; readonly turn:Turn; readonly usage:Usage; readonly locked_model:ModelRef | null
  readonly attempts:Collection<string,Attempt>
}
/** 模型的一次请求尝试。尚未上报时 usage 为 null。 */
export interface Attempt {readonly id:string; readonly step:Step; readonly usage:Usage | null}
/** 消息文本与部件快照，不可直接修改历史消息。 */
export interface Message {
  readonly id:string; readonly session:Session; readonly role:'user'|'assistant'|'tool'; readonly seq:number
  readonly text:string; readonly content:Content
  /** 按 UTF-16 下标截取引用，结束下标不包含在内。 */
  quote(range?:{start:number; end:number}):Quote
}

/** 已暂存的投递意图索引。 */
export interface Pending {readonly index:number; readonly kind:'message'}
/** 本次发送计划，send 仅暂存，处理函数返回 null 后宿主才执行。 */
export interface Submission {
  readonly session:Session; readonly content:Content; readonly intents:readonly Pending[]
  mode:Mode; original_policy:'first' | 'each' | 'manual'; dispatch_policy:'enqueue' | 'after_success'
  /** 按当前策略暂存消息；不会立即唤醒会话。 */
  send(content:Part | Content):Pending
  /** 丢弃已暂存的发送意图。 */
  discard():void
  /** 预览暂存数量、字节数和校验结果。 */
  preview():Promise<{readonly message_count:number; readonly bytes:number; readonly errors:readonly string[]}>
}
