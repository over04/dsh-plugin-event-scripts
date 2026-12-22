import type { Usage } from './models.js'

export type Mode = 'queue' | 'steer'
export interface EventData {
  'command.invoked': { commandId:string; name:string; rawInput:string; text:string; attachmentCount:number }
  'command.started': { commandId:string; name:string }
  'command.finished': { commandId:string; status:string; durationMs:number }
  'command.failed': { commandId:string; errorCode:string; message:string }
  'project.opened': { projectId:string; name:string }
  'project.closed': { projectId:string }
  'project.renamed': { projectId:string; name:string }
  'project.sessionAdded': { projectId:string; sessionId:string }
  'project.sessionRemoved': { projectId:string; sessionId:string }
  'input.enter': { text:string; mode:Mode; attachmentCount:number }
  'input.sendClicked': { text:string; mode:Mode; attachmentCount:number }
  'input.beforeSubmit': { text:string; mode:Mode; attachmentCount:number; source:'enter'|'button'; submissionId:string }
  'prompt.beforeSend': { messageId:string; turn:number; step:number; text:string }
  'prompt.afterSend': { messageId:string; turn:number; step:number; text:string }
  'inbox.inserted': { messageId:string; queue:Mode; position:number }
  'inbox.claimed': { messageId:string; turn:number }
  'inbox.discarded': { messageId:string }
  'agent.created': { agentId:string; source:string }
  'agent.disposed': { agentId:string }
  'agent.statusChanged': { agentId:string; status:string }
  'agent.turnStopping': { turn:number }
  'agent.error': { turn:number; step:number; message:string }
  'turn.started': { turn:number }
  'turn.completed': { turn:number; reason:string; stepCount:number }
  'turn.cancelled': { turn:number; reason:string; stepCount:number }
  'turn.blocked': { turn:number; reason:string; stepCount:number }
  'turn.failed': { turn:number; reason:string; stepCount:number }
  'turn.limitReached': { turn:number; reason:string; stepCount:number }
  'turn.interrupted': { turn:number; reason:string; stepCount:number }
  'step.proposed': { turn:number; step:number; messageIds:readonly string[] }
  'step.started': { turn:number; step:number }
  'step.ended': { turn:number; step:number; durationMs:number }
  'message.userCommitted': { messageId:string; text:string; attachmentIds:readonly string[] }
  'message.assistantCommitted': { turn:number; step:number; messageId:string; text:string; interrupted:boolean }
  'message.toolCommitted': { turn:number; step:number; messageId:string; callId:string; isError:boolean }
  'message.systemChanged': { turn:number; step:number; messageId:string }
  'message.developerChanged': { turn:number; step:number; messageId:string }
  'assistant.attemptRecorded': { turn:number; step:number; seq:number }
  'assistant.textCompleted': { turn:number; step:number; messageId:string; text:string }
  'assistant.interrupted': { turn:number; step:number; messageId:string; text:string }
  'assistant.toolCallsReady': { turn:number; step:number; messageId:string; callIds:readonly string[]; names:readonly string[] }
  'assistant.firstText': { turn:number; step:number; attemptId:string; delta:string }
  'tool.requested': { turn:number; step:number; callId:string; name:string }
  'tool.settled': { turn:number; step:number; callId:string; isError:boolean }
  'tool.groupEnded': { turn:number; step:number; callIds:readonly string[]; failedIds:readonly string[] }
  'request.headerChanged': { turn:number; step:number; reason:string; startsSeries:boolean }
  'request.contextChanged': { turn:number; step:number; provider:string; model:string; contextLimit?:number }
  'model.capacityChanged': { oldLimit:number; newLimit:number }
  'usage.stepRecorded': { turn:number; step:number; usage:Usage }
  'usage.turnSummed': { turn:number; usage:Usage; partial:boolean }
  'stream.started': { turn:number; step:number; attemptId:string }
  'stream.blockOpened': { turn:number; step:number; attemptId:string; index:number; blockType:string }
  'stream.blockClosed': { turn:number; step:number; attemptId:string; index:number; blockType:string }
  'stream.textDelta': { turn:number; step:number; attemptId:string; index:number; seq:number; delta:string }
  'stream.toolArgsDelta': { turn:number; step:number; attemptId:string; index:number; callId:string; bytes:number }
  'stream.usage': { turn:number; step:number; attemptId:string; usage:Usage }
  'stream.finish': { turn:number; step:number; attemptId:string; reason:string }
  'stream.committed': { turn:number; step:number; attemptId:string; eventType:string; seq:number }
  'stream.abandoned': { turn:number; step:number; attemptId:string }
  'workspace.created': { workspaceId:string; name:string }
  'workspace.renamed': { workspaceId:string; name:string; previous:string }
  'workspace.enabled': { workspaceId:string; name:string }
  'workspace.disabled': { workspaceId:string; name:string }
  'hook.bound': { workspaceId:string; hookId:string; eventType:string; entry:string }
  'hook.unbound': { workspaceId:string; hookId:string; eventType:string; entry:string }
  'hook.manuallyEnabled': { workspaceId:string; hookId:string; eventType:string; entry:string }
  'hook.manuallyDisabled': { workspaceId:string; hookId:string; eventType:string; entry:string }
  'editor.saved': { workspaceId:string; path:string; revision:string; previousRevision:string }
}
export type EventName = keyof EventData
export type Editable = 'input.enter' | 'input.beforeSubmit' | 'prompt.beforeSend'
