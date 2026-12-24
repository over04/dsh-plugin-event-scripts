import type { EventData, EventName } from './contract/events.js'

type Scope = 'session' | 'workspace' | 'project' | 'closed' | 'member'
type Depth = 'base' | 'turn' | 'step' | 'attempt'
type Action = 'observe' | 'edit' | 'command'

/** 同一事件目录驱动声明、运行时、宿主授权与编辑器。member 只有会话标识。 */
function spec<S extends Scope,D extends Depth,A extends Action,M extends boolean>(
  label:string, fields:string, scope:S, depth:D, action:A, message:M,
) {
  return {label,fields,scope,depth,action,message}
}

export const events = {
  'command.invoked': spec('脚本命令执行', 'commandId:string; name:string; rawInput:string; text:string; attachmentCount:number', 'session', 'base', 'command', false),
  'command.started': spec('原生命令开始', 'commandId:string; name:string', 'session', 'base', 'observe', false),
  'command.finished': spec('原生命令完成', 'commandId:string; status:string; durationMs:number', 'session', 'base', 'observe', false),
  'command.failed': spec('原生命令失败', 'commandId:string; errorCode:string; message:string', 'session', 'base', 'observe', false),
  'project.opened': spec('项目打开', 'projectId:string; name:string', 'project', 'base', 'observe', false),
  'project.closed': spec('项目关闭', 'projectId:string', 'closed', 'base', 'observe', false),
  'project.renamed': spec('项目改名', 'projectId:string; name:string', 'project', 'base', 'observe', false),
  'project.sessionAdded': spec('会话加入项目', 'projectId:string; sessionId:string', 'member', 'base', 'observe', false),
  'project.sessionRemoved': spec('会话移出项目', 'projectId:string; sessionId:string', 'member', 'base', 'observe', false),
  'input.enter': spec('用户输入回车', 'text:string; mode:Mode; attachmentCount:number', 'session', 'base', 'edit', false),
  'input.sendClicked': spec('点击发送', 'text:string; mode:Mode; attachmentCount:number', 'session', 'base', 'observe', false),
  'input.beforeSubmit': spec('普通输入提交前', 'text:string; mode:Mode; attachmentCount:number; source:"enter"|"button"; submissionId:string', 'session', 'base', 'edit', false),
  'prompt.beforeSend': spec('提示词发送前', 'messageId:string; turn:number; step:number; text:string', 'session', 'step', 'edit', true),
  'prompt.afterSend': spec('提示词发送后', 'messageId:string; turn:number; step:number; text:string', 'session', 'step', 'observe', true),
  'inbox.inserted': spec('消息入队', 'messageId:string; queue:Mode; position:number', 'session', 'base', 'observe', false),
  'inbox.claimed': spec('消息出队', 'messageId:string; turn:number', 'session', 'turn', 'observe', false),
  'inbox.discarded': spec('移除排队消息', 'messageId:string', 'session', 'base', 'observe', false),
  'agent.created': spec('代理创建', 'agentId:string; source:string', 'session', 'base', 'observe', false),
  'agent.disposed': spec('代理释放', 'agentId:string', 'session', 'base', 'observe', false),
  'agent.statusChanged': spec('代理状态变化', 'agentId:string; status:string', 'session', 'base', 'observe', false),
  'agent.turnStopping': spec('轮次准备结束', 'turn:number', 'session', 'turn', 'observe', false),
  'agent.error': spec('代理错误', 'turn:number; step:number; message:string', 'session', 'step', 'observe', false),
  'turn.started': spec('轮次开始', 'turn:number', 'session', 'turn', 'observe', false),
  'turn.completed': spec('轮次正常结束', 'turn:number; reason:string; stepCount:number', 'session', 'turn', 'observe', false),
  'turn.cancelled': spec('轮次已取消', 'turn:number; reason:string; stepCount:number', 'session', 'turn', 'observe', false),
  'turn.blocked': spec('轮次被阻止', 'turn:number; reason:string; stepCount:number', 'session', 'turn', 'observe', false),
  'turn.failed': spec('轮次失败', 'turn:number; reason:string; stepCount:number', 'session', 'turn', 'observe', false),
  'turn.limitReached': spec('轮次达到令牌上限', 'turn:number; reason:string; stepCount:number', 'session', 'turn', 'observe', false),
  'turn.interrupted': spec('轮次中断', 'turn:number; reason:string; stepCount:number', 'session', 'turn', 'observe', false),
  'step.proposed': spec('步骤提案', 'turn:number; step:number; messageIds:readonly string[]', 'session', 'step', 'observe', false),
  'step.started': spec('步骤开始', 'turn:number; step:number', 'session', 'step', 'observe', false),
  'step.ended': spec('步骤结束', 'turn:number; step:number; durationMs:number', 'session', 'step', 'observe', false),
  'message.userCommitted': spec('用户消息写入', 'messageId:string; text:string; attachmentIds:readonly string[]', 'session', 'base', 'observe', true),
  'message.assistantCommitted': spec('助手消息写入', 'turn:number; step:number; messageId:string; text:string; interrupted:boolean', 'session', 'step', 'observe', true),
  'message.toolCommitted': spec('工具消息写入', 'turn:number; step:number; messageId:string; callId:string; isError:boolean', 'session', 'step', 'observe', false),
  'message.systemChanged': spec('系统消息更新', 'turn:number; step:number; messageId:string', 'session', 'step', 'observe', false),
  'message.developerChanged': spec('开发者消息更新', 'turn:number; step:number; messageId:string', 'session', 'step', 'observe', false),
  'assistant.attemptRecorded': spec('模型尝试写入', 'turn:number; step:number; seq:number', 'session', 'step', 'observe', false),
  'assistant.textCompleted': spec('助手文本完成', 'turn:number; step:number; messageId:string; text:string', 'session', 'step', 'observe', true),
  'assistant.interrupted': spec('助手输出中断', 'turn:number; step:number; messageId:string; text:string', 'session', 'step', 'observe', true),
  'assistant.toolCallsReady': spec('工具调用已生成', 'turn:number; step:number; messageId:string; callIds:readonly string[]; names:readonly string[]', 'session', 'step', 'observe', false),
  'assistant.firstText': spec('首次输出文本', 'turn:number; step:number; attemptId:string; delta:string', 'session', 'attempt', 'observe', false),
  'tool.requested': spec('模型请求工具', 'turn:number; step:number; callId:string; name:string', 'session', 'step', 'observe', false),
  'tool.settled': spec('工具调用结算', 'turn:number; step:number; callId:string; isError:boolean', 'session', 'step', 'observe', false),
  'tool.groupEnded': spec('本步工具调用完成', 'turn:number; step:number; callIds:readonly string[]; failedIds:readonly string[]', 'session', 'step', 'observe', false),
  'request.headerChanged': spec('请求头更新', 'turn:number; step:number; reason:string; startsSeries:boolean', 'session', 'step', 'observe', false),
  'request.contextChanged': spec('请求路由更新', 'turn:number; step:number; provider:string; model:string; contextLimit?:number', 'session', 'step', 'observe', false),
  'model.capacityChanged': spec('模型容量变化', 'oldLimit:number; newLimit:number', 'session', 'base', 'observe', false),
  'usage.requestRecorded': spec('单次请求用量（含重试与压缩，按请求标识去重）', 'requestId:string; kind:"normal"|"retry"|"compaction"; provider:string|null; model:string|null; usage:Usage', 'session', 'base', 'observe', false),
  'usage.compactionRecorded': spec('压缩请求用量结算（不并入步骤统计）', 'requestId:string; compactionId:string; provider:string|null; model:string|null; usage:Usage; beforeTokens:number|null; afterTokens:number|null', 'session', 'base', 'observe', false),
  'compaction.started': spec('开始压缩上下文', 'compactionId:string', 'session', 'base', 'observe', false),
  'compaction.completed': spec('压缩已完成', 'compactionId:string', 'session', 'base', 'observe', false),
  'compaction.failed': spec('压缩失败', 'compactionId:string; error:string', 'session', 'base', 'observe', false),
  'compaction.cancelled': spec('压缩已取消', 'compactionId:string; error:string', 'session', 'base', 'observe', false),
  'usage.stepRecorded': spec('步骤用量结算', 'turn:number; step:number; usage:Usage', 'session', 'step', 'observe', false),
  'usage.turnSummed': spec('轮次用量汇总', 'turn:number; usage:Usage; partial:boolean', 'session', 'turn', 'observe', false),
  'stream.started': spec('模型流开始', 'turn:number; step:number; attemptId:string', 'session', 'attempt', 'observe', false),
  'stream.blockOpened': spec('模型流内容块开始', 'turn:number; step:number; attemptId:string; index:number; blockType:string', 'session', 'attempt', 'observe', false),
  'stream.blockClosed': spec('模型流内容块结束', 'turn:number; step:number; attemptId:string; index:number; blockType:string', 'session', 'attempt', 'observe', false),
  'stream.textDelta': spec('模型流文本增量', 'turn:number; step:number; attemptId:string; index:number; seq:number; delta:string', 'session', 'attempt', 'observe', false),
  'stream.toolArgsDelta': spec('模型流工具参数增量', 'turn:number; step:number; attemptId:string; index:number; callId:string; bytes:number', 'session', 'attempt', 'observe', false),
  'stream.usage': spec('模型流用量更新', 'turn:number; step:number; attemptId:string; usage:Usage', 'session', 'attempt', 'observe', false),
  'stream.finish': spec('模型流输出结束', 'turn:number; step:number; attemptId:string; reason:string', 'session', 'attempt', 'observe', false),
  'stream.committed': spec('模型流持久化完成', 'turn:number; step:number; attemptId:string; eventType:string; seq:number', 'session', 'attempt', 'observe', false),
  'stream.abandoned': spec('模型流放弃写入', 'turn:number; step:number; attemptId:string', 'session', 'attempt', 'observe', false),
  'workspace.created': spec('脚本工作区创建', 'workspaceId:string; name:string', 'workspace', 'base', 'observe', false),
  'workspace.renamed': spec('脚本工作区改名', 'workspaceId:string; name:string; previous:string', 'workspace', 'base', 'observe', false),
  'workspace.enabled': spec('脚本工作区开启', 'workspaceId:string; name:string', 'workspace', 'base', 'observe', false),
  'workspace.disabled': spec('脚本工作区关闭', 'workspaceId:string; name:string', 'workspace', 'base', 'observe', false),
  'hook.bound': spec('脚本绑定', 'workspaceId:string; hookId:string; eventType:string; entry:string', 'workspace', 'base', 'observe', false),
  'hook.unbound': spec('脚本解绑', 'workspaceId:string; hookId:string; eventType:string; entry:string', 'workspace', 'base', 'observe', false),
  'hook.manuallyEnabled': spec('脚本启用', 'workspaceId:string; hookId:string; eventType:string; entry:string', 'workspace', 'base', 'observe', false),
  'hook.manuallyDisabled': spec('脚本停用', 'workspaceId:string; hookId:string; eventType:string; entry:string', 'workspace', 'base', 'observe', false),
  'editor.saved': spec('保存脚本文件', 'workspaceId:string; path:string; revision:string; previousRevision:string', 'workspace', 'base', 'observe', false),
} satisfies Record<keyof EventData, unknown>

export const eventNames = Object.keys(events) as EventName[]
export const isEvent = (key:string): key is EventName => Object.hasOwn(events,key)
export const writable = (key:EventName) => events[key].action === 'edit'
export const canSubmit = (key:EventName) => events[key].action !== 'observe'
export const workspaceEvent = (key:EventName) => events[key].scope === 'workspace'
export const hasSessionId = (key:EventName) => ['session','member'].includes(events[key].scope)
export const hasTurn = (key:EventName) => events[key].depth !== 'base'
export const hasStep = (key:EventName) => ['step','attempt'].includes(events[key].depth)
export const hasAttempt = (key:EventName) => events[key].depth === 'attempt'
