import type { EventName, EventData, Editable, Mode, EventsMatching } from './events.js'
import type { Settings } from './models.js'
import type { Writable } from './storage.js'
import type { MediaFactory } from './content.js'
import type { Attempt, Message, Session, Step, Submission, Turn } from './session.js'
import type { Client, Hook, HookRun, Project, ProjectSummary, ScriptWorkspace } from './workspace.js'
import type { VariableSchema, Variables } from './variables.js'

type SessionEvent = EventsMatching<{scope:'session'}>
type MemberEvent = EventsMatching<{scope:'member'}>
type WriteEvent = EventsMatching<{action:'edit'|'command'}>
type InputEvent = Extract<EventName, `input.${string}`>
type AtTurn = EventsMatching<{depth:'turn'|'step'|'attempt'}>
type AtStep = EventsMatching<{depth:'step'|'attempt'}>
type AtAttempt = EventsMatching<{depth:'attempt'}>
type AtMessage = EventsMatching<{message:true}>

/** 绑定事件的载荷。timestamp 为毫秒时间戳，轮次和步骤从 1 开始。 */
export type EventOf<K extends EventName> = K extends EventName ? Readonly<{type:K; timestamp:number} & EventData[K]> &
  (K extends SessionEvent ? {readonly sessionId:string} : {}) &
  (K extends Editable ? {text:string} & (K extends InputEvent ? {mode:Mode} : {}) : {}) : never
export type ScriptEvent = EventOf<EventName>
/** 默认导出异步处理器。观察事件无返回值，编辑事件返回事件或 null，命令返回 null 或错误。 */
export type Handler<K extends EventName> = (event:EventOf<K>, ctx:Context<K>) =>
  K extends Editable ? Promise<EventOf<K> | null> :
  K extends 'command.invoked' ? Promise<null | {kind:'error'; text:string}> : Promise<void>

type CurrentStep<K> = Step & (K extends AtAttempt ? {readonly attempt:Attempt} : {})
type CurrentTurn<K> = Turn & (K extends AtStep ? {readonly step:CurrentStep<K>} : {})
type EventSession<K> = (K extends WriteEvent ? Writable<Session> & {readonly project?:Writable<Project>} : Session) &
  (K extends AtTurn ? {readonly turn:CurrentTurn<K>} : {}) &
  (K extends AtMessage ? {readonly message:Message} : {})
type SubmissionRun = HookRun & {readonly hook:Writable<Hook>; readonly submission:Submission; readonly media:MediaFactory}

/** 公共能力与事件修改权无关。可用的方法总是返回确定的资源。 */
export interface BaseContext<R extends HookRun = HookRun, HasSession extends boolean = false> {
  /** 获取本次调用的服务方、模型和容量快照。 */
  get_settings():Settings
  /** 工作台确认的入口静态配置（包含默认值）。 */
  get_config():Readonly<Record<string,number|boolean|string>>
  /** 获取执行标识、绑定、截止时间及调试日志。 */
  get_run():R
  /** 脚本所在工作区，区别于工作区事件的被操作目标。 */
  get_script_workspace():ScriptWorkspace
  /** 会话事件通知来源会话；项目及工作区事件向当前在线界面发送全局通知。 */
  get_client():Client
  /** 绑定共享变量。只有会话事件及项目成员事件可用 session 变量。
   * @example
   * const schema = {namespace:'monitor',session:{last:0},global:{limit:0.9}} satisfies VariableSchema
   * const vars = ctx.get_vars(schema)
   * if (await vars.session.last.set_if_greater(event.turn)) ctx.get_client().notify('本轮首次提醒')
   */
  get_vars<D extends VariableSchema>(schema:D):Variables<D,HasSession>
}
export interface SessionAccess<S extends Session = Session> {
  /** 触发事件的会话，含历史、累计用量、命令及当前事件关联资源。 */
  get_session():S
}
export interface TurnAccess<T extends Turn = Turn> {
  /** 触发轮次，与 get_session().turn 是同一个对象。 */
  get_turn():T
}
export interface StepAccess<S extends Step = Step> {
  /** 触发步骤，并非历史中的最后一步。 */
  get_step():S
}
export interface AttemptAccess {
  /** 触发本次流事件的请求尝试。 */
  get_attempt():Attempt
}
export interface MessageAccess {
  /** 触发消息的快照，未写入历史的草稿 seq 为 0。 */
  get_message():Message
}
export interface SubmissionAccess {
  /** 暂存替换投递；返回 null 时才采纳。 */
  get_submission():Submission
  /** 创建本次投递可用的媒体源。 */
  get_media():MediaFactory
}
export interface ProjectAccess<P extends ProjectSummary = Project> {
  /** 关联项目；project.closed 仅有标识和名称。 */
  get_project():P
}
export interface MemberAccess {
  /** 项目成员变化仅保证关联会话的标识，不打开该会话。 */
  get_session_ref():{readonly id:string}
}
export interface WorkspaceAccess {
  /** 事件目标工作区，可以不同于执行脚本所在工作区。 */
  get_workspace():ScriptWorkspace
}

export type SessionContext<K extends SessionEvent> = BaseContext<K extends WriteEvent ? SubmissionRun : HookRun,true> &
  SessionAccess<EventSession<K>> & (K extends AtTurn ? TurnAccess<CurrentTurn<K>> : {}) &
  (K extends AtStep ? StepAccess<CurrentStep<K>> : {}) & (K extends AtAttempt ? AttemptAccess : {}) &
  (K extends AtMessage ? MessageAccess : {}) & (K extends WriteEvent ? SubmissionAccess : {})
type ContextFor<K extends EventName> = K extends SessionEvent ? SessionContext<K> :
  K extends MemberEvent ? BaseContext<HookRun,true> & ProjectAccess & MemberAccess :
  K extends EventsMatching<{scope:'closed'}> ? BaseContext & ProjectAccess<ProjectSummary> :
  K extends EventsMatching<{scope:'project'}> ? BaseContext & ProjectAccess : BaseContext & WorkspaceAccess
/** 按事件名索引的能力组合。未关联的资源不会出现在补全中。 */
export type ContextMap = { [K in EventName]: ContextFor<K> }
export type Context<K extends EventName> = ContextMap[K]
