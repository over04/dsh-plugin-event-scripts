# 轮次、流、工具与代理

[设计目录](../../../EVENT-CTX-PLAN.md) · [已接通事件](../../../src/shared/events.ts)

| 事件全名 | 触发条件 | event 字段 |
| --- | --- | --- |
| `assistant.firstText` | 该次尝试第一个非空可见文本片段 | `turn, step, attemptId, delta` |
| `assistant.textCompleted` | 单条未中断的助手文本已完整写入会话，轮次状态独立记录 | `turn, step, messageId, text` |
| `assistant.interrupted` | 用户停止后仅保存已输出的部分 | `messageId, text, turn, step` |
| `assistant.attemptRecorded` | 请求尝试已记录，未生成助手消息 | `turn, step, seq` |
| `assistant.toolCallsReady` | 助手消息包含待执行的工具调用 | `messageId, callIds, names` |
| `turn.started` | 新一轮开始，尚未取完输入 | `turn` |
| `turn.completed` | 整轮正常结束，可包含多个模型步骤或空轮 | `turn, stepCount, lastAssistantId?` |
| `turn.cancelled` | 活动收到取消并结束 | `turn, reason` |
| `turn.blocked` | 首步或后续步骤被拒绝 | `turn, stepCount` |
| `turn.failed` | 本轮以错误结束 | `turn, errorCode, message` |
| `turn.limitReached` | 最终结束原因为 max-tokens | `turn, stepCount` |
| `turn.interrupted` | 运行中断被确认，恢复历史时仅重建状态 | `turn, lastStep?` |
| `step.proposed` | 宿主提交下一步执行计划，等待许可 | `turn, step, messageIds` |
| `step.started` | 该步获准进入 | `turn, step` |
| `step.ended` | 当前步骤结束，后续步骤独立记录 | `turn, step, durationMs` |
| `message.userCommitted` | 用户输入写入会话记录 | `messageId, text, attachmentIds` |
| `message.assistantCommitted` | 助手消息已写入会话记录，可能包含工具调用或中断前的部分文本 | `turn, step, messageId, text, interrupted` |
| `message.toolCommitted` | 工具结果写入会话记录 | `turn, step, callId, messageId, isError` |
| `message.systemChanged` | 系统消息变更，仅公开元数据 | `messageId, changeKind` |
| `message.developerChanged` | 开发者层工具或指令清单更新 | `messageId, addedCount, removedCount` |
| `message.replaced` | 投影视图替换历史消息 | `oldIds, newIds` |
| `message.removed` | 消息从当前可见视图移除 | `messageIds, reason` |
| `stream.started` | 每次流尝试开始，包括重试 | `attemptId, turn, step` |
| `stream.blockOpened` | 一个内容块开始 | `attemptId, index, blockType` |
| `stream.textDelta` | 可见文本增量可用，按序号合并 | `attemptId, index, seq, delta` |
| `stream.toolArgsDelta` | 工具参数增量可用，仅公开字节数 | `attemptId, callId, bytes` |
| `stream.blockClosed` | 一个内容块结束 | `attemptId, index, blockType` |
| `stream.usage` | 服务方报告用量 | `attemptId, usage` |
| `stream.finish` | 模型报告输出流结束的原因，保存状态另行记录 | `attemptId, reason` |
| `stream.committed` | 本次流已记为消息或尝试 | `attemptId, eventType, seq` |
| `stream.abandoned` | 流未能写入会话 | `attemptId` |
| `inbox.inserted` | 一条消息进入排队或插话队列 | `messageId, queue, position` |
| `inbox.claimed` | 宿主取出待处理消息 | `messageId, turn` |
| `inbox.discarded` | 待处理消息被移除，正常出队除外 | `messageId, queue` |
| `inbox.reordered` | 同一队列调整顺序 | `queue, orderedIds` |
| `inbox.cleared` | 用户清空非空队列 | `queue, removedIds` |
| `tool.requested` | 模型请求调用工具，参数尚未完成校验 | `callId, name, turn, step` |
| `tool.beforeExecute` | 执行前策略检查开始，仅提供观察权限 | `callId, name, argKeys` |
| `tool.dispatched` | 通过策略检查，即将派发 | `callId, name` |
| `tool.afterExecute` | 工具执行返回，最终结果尚可被宿主处理 | `callId, name, isError, durationMs` |
| `tool.settled` | 宿主得出最终执行结果，含拒绝和取消 | `callId, name, status, durationMs` |
| `tool.denied` | 策略或授权审核拒绝 | `callId, name, reason` |
| `tool.cancelled` | 调用被取消 | `callId, name, phase` |
| `tool.timedOut` | 明确收到超时结果 | `callId, name, timeoutMs` |
| `tool.failed` | 最终为执行错误，排除已单列的拒绝、取消和超时 | `callId, name, errorCode, message` |
| `tool.groupEnded` | 同一步骤内的工具调用全部结束 | `turn, step, callIds, failedIds` |
| `agent.created` | Agent 实例创建 | `agentId, source` |
| `agent.disposed` | Agent 实例释放，仅保留最终只读快照 | `agentId` |
| `agent.statusChanged` | 空闲与运行状态切换 | `agentId, previous, status` |
| `agent.turnStopping` | 准备结束一轮，仍可能收到插话 | `turn` |
| `agent.error` | 宿主执行期间发生异常 | `turn, step, errorCode, message` |
