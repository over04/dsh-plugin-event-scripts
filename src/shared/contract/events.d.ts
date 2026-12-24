import type { Usage } from './models.js'

export type Mode = 'queue' | 'steer'
/** 事件载荷。Handler 自动补充 type、timestamp 和归属会话的 sessionId。 */
export interface EventData {
  /** 返回 null 完成，返回 {kind:"error",text} 拒绝并取消暂存投递。 */
  'command.invoked': { commandId:string; name:string; rawInput:string; text:string; attachmentCount:number }
  /** 原生命令开始。只读，返回值忽略。 */
  'command.started': { commandId:string; name:string }
  /** 原生命令完成。只读，返回值忽略。 */
  'command.finished': { commandId:string; status:string; durationMs:number }
  /** 原生命令失败。只读，返回值忽略。 */
  'command.failed': { commandId:string; errorCode:string; message:string }
  /** 项目打开。只读，返回值忽略。 */
  'project.opened': { projectId:string; name:string }
  /** 关闭后只有项目摘要，无目录与成员查询。 */
  'project.closed': { projectId:string }
  /** 项目改名。只读，返回值忽略。 */
  'project.renamed': { projectId:string; name:string }
  /** 会话加入项目。只读，返回值忽略。 */
  'project.sessionAdded': { projectId:string; sessionId:string }
  /** 会话移出项目。只读，返回值忽略。 */
  'project.sessionRemoved': { projectId:string; sessionId:string }
  /** 用户输入回车。返回事件放行，null 拦截。 */
  'input.enter': { text:string; mode:Mode; attachmentCount:number }
  /** 点击发送。只读，返回值忽略。 */
  'input.sendClicked': { text:string; mode:Mode; attachmentCount:number }
  /** 回车与点击共用的提交前入口；返回原事件放行，null 拦截。 */
  'input.beforeSubmit': { text:string; mode:Mode; attachmentCount:number; source:'enter'|'button'; submissionId:string }
  /** 提示词发送前。返回事件放行，null 拦截。 */
  'prompt.beforeSend': { messageId:string; turn:number; step:number; text:string }
  /** 模型响应流首次开始时触发，每条已发送用户消息一次。 */
  'prompt.afterSend': { messageId:string; turn:number; step:number; text:string }
  /** 消息入队。只读，返回值忽略。 */
  'inbox.inserted': { messageId:string; queue:Mode; position:number }
  /** 消息出队。只读，返回值忽略。 */
  'inbox.claimed': { messageId:string; turn:number }
  /** 移除排队消息。只读，返回值忽略。 */
  'inbox.discarded': { messageId:string }
  /** 代理创建。只读，返回值忽略。 */
  'agent.created': { agentId:string; source:string }
  /** 代理释放。只读，返回值忽略。 */
  'agent.disposed': { agentId:string }
  /** 代理状态变化。只读，返回值忽略。 */
  'agent.statusChanged': { agentId:string; status:string }
  /** 轮次准备结束。只读，返回值忽略。 */
  'agent.turnStopping': { turn:number }
  /** 代理错误。只读，返回值忽略。 */
  'agent.error': { turn:number; step:number; message:string }
  /** 轮次开始。只读，返回值忽略。 */
  'turn.started': { turn:number }
  /** 轮次正常结束。只读，返回值忽略。 */
  'turn.completed': { turn:number; reason:string; stepCount:number }
  /** 轮次已取消。只读，返回值忽略。 */
  'turn.cancelled': { turn:number; reason:string; stepCount:number }
  /** 轮次被阻止。只读，返回值忽略。 */
  'turn.blocked': { turn:number; reason:string; stepCount:number }
  /** 轮次失败。只读，返回值忽略。 */
  'turn.failed': { turn:number; reason:string; stepCount:number }
  /** 轮次达到令牌上限。只读，返回值忽略。 */
  'turn.limitReached': { turn:number; reason:string; stepCount:number }
  /** 轮次中断。只读，返回值忽略。 */
  'turn.interrupted': { turn:number; reason:string; stepCount:number }
  /** 步骤提案。只读，返回值忽略。 */
  'step.proposed': { turn:number; step:number; messageIds:readonly string[] }
  /** 步骤开始。只读，返回值忽略。 */
  'step.started': { turn:number; step:number }
  /** 步骤结束。只读，返回值忽略。 */
  'step.ended': { turn:number; step:number; durationMs:number }
  /** 用户消息写入。只读，返回值忽略。 */
  'message.userCommitted': { messageId:string; text:string; attachmentIds:readonly string[] }
  /** 助手消息写入。只读，返回值忽略。 */
  'message.assistantCommitted': { turn:number; step:number; messageId:string; text:string; interrupted:boolean }
  /** 工具消息写入。只读，返回值忽略。 */
  'message.toolCommitted': { turn:number; step:number; messageId:string; callId:string; isError:boolean }
  /** 系统消息更新。只读，返回值忽略。 */
  'message.systemChanged': { turn:number; step:number; messageId:string }
  /** 开发者消息更新。只读，返回值忽略。 */
  'message.developerChanged': { turn:number; step:number; messageId:string }
  /** 模型尝试写入。只读，返回值忽略。 */
  'assistant.attemptRecorded': { turn:number; step:number; seq:number }
  /** 助手文本完成。只读，返回值忽略。 */
  'assistant.textCompleted': { turn:number; step:number; messageId:string; text:string }
  /** 助手输出中断。只读，返回值忽略。 */
  'assistant.interrupted': { turn:number; step:number; messageId:string; text:string }
  /** 工具调用已生成。只读，返回值忽略。 */
  'assistant.toolCallsReady': { turn:number; step:number; messageId:string; callIds:readonly string[]; names:readonly string[] }
  /** 首次输出文本。只读，返回值忽略。 */
  'assistant.firstText': { turn:number; step:number; attemptId:string; delta:string }
  /** 模型请求工具。只读，返回值忽略。 */
  'tool.requested': { turn:number; step:number; callId:string; name:string }
  /** 工具调用结算。只读，返回值忽略。 */
  'tool.settled': { turn:number; step:number; callId:string; isError:boolean }
  /** 本步工具调用完成。只读，返回值忽略。 */
  'tool.groupEnded': { turn:number; step:number; callIds:readonly string[]; failedIds:readonly string[] }
  /** 请求头更新。只读，返回值忽略。 */
  'request.headerChanged': { turn:number; step:number; reason:string; startsSeries:boolean }
  /** 请求路由更新。只读，返回值忽略。 */
  'request.contextChanged': { turn:number; step:number; provider:string; model:string; contextLimit?:number }
  /** 模型容量变化。只读，返回值忽略。 */
  'model.capacityChanged': { oldLimit:number; newLimit:number }
  /** 单次请求用量（含重试与压缩，按请求标识去重）。 */
  'usage.requestRecorded': { requestId:string; kind:"normal"|"retry"|"compaction"; provider:string|null; model:string|null; usage:Usage }
  /** 压缩请求用量结算（不并入步骤统计）。 */
  'usage.compactionRecorded': { requestId:string; compactionId:string; provider:string|null; model:string|null; usage:Usage; beforeTokens:number|null; afterTokens:number|null }
  /** 开始压缩上下文。 */
  'compaction.started': { compactionId:string }
  /** 压缩已完成。 */
  'compaction.completed': { compactionId:string }
  /** 压缩失败。 */
  'compaction.failed': { compactionId:string; error:string }
  /** 压缩已取消。 */
  'compaction.cancelled': { compactionId:string; error:string }
  /** 步骤结束且有用量时触发，合计本步全部尝试；可立即通知来源会话。 */
  'usage.stepRecorded': { turn:number; step:number; usage:Usage }
  /** 轮次结束时汇总各步。只关联轮次，不假设存在最后一步。 */
  'usage.turnSummed': { turn:number; usage:Usage; partial:boolean }
  /** 模型流开始。只读，返回值忽略。 */
  'stream.started': { turn:number; step:number; attemptId:string }
  /** 模型流内容块开始。只读，返回值忽略。 */
  'stream.blockOpened': { turn:number; step:number; attemptId:string; index:number; blockType:string }
  /** 模型流内容块结束。只读，返回值忽略。 */
  'stream.blockClosed': { turn:number; step:number; attemptId:string; index:number; blockType:string }
  /** 模型流文本增量。只读，返回值忽略。 */
  'stream.textDelta': { turn:number; step:number; attemptId:string; index:number; seq:number; delta:string }
  /** 模型流工具参数增量。只读，返回值忽略。 */
  'stream.toolArgsDelta': { turn:number; step:number; attemptId:string; index:number; callId:string; bytes:number }
  /** 当前尝试的用量快照，后续可能更新；不要累加各次流更新。 */
  'stream.usage': { turn:number; step:number; attemptId:string; usage:Usage }
  /** 模型流输出结束。只读，返回值忽略。 */
  'stream.finish': { turn:number; step:number; attemptId:string; reason:string }
  /** 模型流持久化完成。只读，返回值忽略。 */
  'stream.committed': { turn:number; step:number; attemptId:string; eventType:string; seq:number }
  /** 模型流放弃写入。只读，返回值忽略。 */
  'stream.abandoned': { turn:number; step:number; attemptId:string }
  /** 脚本工作区创建。只读，返回值忽略。 */
  'workspace.created': { workspaceId:string; name:string }
  /** 脚本工作区改名。只读，返回值忽略。 */
  'workspace.renamed': { workspaceId:string; name:string; previous:string }
  /** 脚本工作区开启。只读，返回值忽略。 */
  'workspace.enabled': { workspaceId:string; name:string }
  /** 脚本工作区关闭。只读，返回值忽略。 */
  'workspace.disabled': { workspaceId:string; name:string }
  /** 脚本绑定。只读，返回值忽略。 */
  'hook.bound': { workspaceId:string; hookId:string; eventType:string; entry:string }
  /** 脚本解绑。只读，返回值忽略。 */
  'hook.unbound': { workspaceId:string; hookId:string; eventType:string; entry:string }
  /** 脚本启用。只读，返回值忽略。 */
  'hook.manuallyEnabled': { workspaceId:string; hookId:string; eventType:string; entry:string }
  /** 脚本停用。只读，返回值忽略。 */
  'hook.manuallyDisabled': { workspaceId:string; hookId:string; eventType:string; entry:string }
  /** 保存脚本文件。只读，返回值忽略。 */
  'editor.saved': { workspaceId:string; path:string; revision:string; previousRevision:string }
}
export type EventName = keyof EventData
/** 运行时与构建时共同使用的事件元数据。 */
type EventCatalog = typeof import('../events.js').events
export type EventsMatching<P> = { [K in EventName]: EventCatalog[K] extends P ? K : never }[EventName]
/** 可以改写、返回事件或用 null 拦截的事件。 */
export type Editable = EventsMatching<{action:'edit'}>
