# 审批、对话、脚本与项目

[设计目录](../../../EVENT-CTX-PLAN.md) · [已接通事件](../../../src/shared/events.ts)

| 事件全名 | 触发条件 | event 字段 |
| --- | --- | --- |
| `approval.asked` | 向用户请求授权审核 | `approvalId, callId?, action` |
| `approval.decided` | 用户或既有策略给出结果 | `approvalId, decision` |
| `approval.policyChanged` | 授权审核策略发生变化 | `previous, current` |
| `artifact.presented` | 向用户展示交付物 | `artifactIds, names` |
| `artifact.imageOffloaded` | 图片转为外部存储引用 | `messageId, imageId` |
| `connection.connected` | 本次客户端首次连接 | `clientId` |
| `connection.disconnected` | 连接中断 | `clientId, reason` |
| `connection.restored` | 断线后重连 | `clientId, offlineMs` |
| `context.compactionStarted` | 开始压缩历史 | `runId, beforeTokens?` |
| `context.summaryReady` | 本次压缩已生成摘要 | `runId, summaryId, charCount` |
| `context.pruned` | 部分历史被裁剪 | `runId, removedCount` |
| `context.compactionEnded` | 压缩结束 | `runId, status, afterTokens?` |
| `conversation.opened` | 打开会话视图 | `sessionId, viewId` |
| `conversation.switched` | 切换当前会话 | `previousId, sessionId` |
| `conversation.closed` | 关闭会话视图，不等于销毁 Agent | `sessionId, viewId` |
| `conversation.forked` | 用户从消息分叉 | `parentSessionId, sessionId, fromSeq` |
| `conversation.archived` | 归档会话 | `sessionId` |
| `conversation.restored` | 从归档恢复 | `sessionId` |
| `conversation.renamed` | 用户手动命名成功 | `sessionId, title` |
| `draft.created` | 当前会话首次产生非空草稿 | `revision, text` |
| `draft.changed` | 编辑停顿后草稿发生变化 | `revision, text, changedRange` |
| `draft.restored` | 恢复已有草稿 | `revision, text` |
| `draft.cleared` | 用户清空原有草稿 | `revision, previousLength` |
| `draft.selectionChanged` | 输入框选区改变 | `revision, start, end` |
| `editor.opened` | 打开脚本文件 | `path, revision` |
| `editor.saved` | 手动保存脚本成功 | `path, revision, previousRevision` |
| `editor.closed` | 关闭脚本标签 | `path, dirty` |
| `editor.selectionChanged` | 脚本编辑器选区变化 | `path, start, end` |
| `editor.diagnosticsChanged` | 编辑产生新的静态诊断 | `path, errors, warnings` |
| `feedback.recorded` | 用户提交一次反馈 | `feedbackId, category` |
| `feedback.messageRated` | 新增或更新消息评分 | `messageId, rating` |
| `feedback.ratingRemoved` | 撤销评分 | `messageId` |
| `goal.created` | 新建目标 | `goalId, objective` |
| `goal.changed` | 目标文本或限制变更 | `goalId, revision, changedFields` |
| `goal.paused` | 目标暂停 | `goalId, revision` |
| `goal.resumed` | 目标继续 | `goalId, revision` |
| `goal.blocked` | 目标因依赖停住 | `goalId, reason` |
| `goal.completed` | 目标达成 | `goalId, rounds` |
| `hook.bound` | 绑定事件与入口 | `hookId, eventType, entry` |
| `hook.unbound` | 移除绑定 | `hookId, eventType` |
| `hook.reordered` | 用户调整 Hook 顺序 | `workspaceId, orderedIds` |
| `hook.manuallyEnabled` | 手动开启 Hook | `hookId` |
| `hook.manuallyDisabled` | 手动停用 Hook，排除故障停用 | `hookId` |
| `job.registered` | 后台任务登记 | `jobId, label, kind` |
| `job.settled` | 任务进入终态 | `jobId, status, durationMs` |
| `job.failed` | 任务以失败结束 | `jobId, errorCode` |
| `job.cancelled` | 任务已被取消 | `jobId, reason` |
| `model.selectionChanged` | 选中的模型变化 | `previous, current` |
| `model.providerChanged` | 服务提供方切换 | `oldProvider, provider` |
| `model.reasoningLevelChanged` | 用户选择的推理强度变化 | `previous, current` |
| `model.capacityChanged` | 可用上下文上限变化 | `oldLimit, newLimit` |
| `plan.modeChanged` | 切换计划模式 | `previous, current` |
| `plan.todoAdded` | 新增待办 | `todoId, title` |
| `plan.todoUpdated` | 调整已有待办 | `todoId, changedFields` |
| `plan.todoCompleted` | 待办从未完成转为完成 | `todoId, title` |
| `plan.todoRemoved` | 删除待办 | `todoId` |
| `project.opened` | 打开 DSH 工作区 | `projectId, name` |
| `project.closed` | 关闭 DSH 工作区 | `projectId` |
| `project.switched` | 切换 DSH 工作区 | `previousId, projectId` |
| `project.renamed` | DSH 工作区重命名 | `projectId, name` |
| `project.sessionAdded` | 会话加入工作区 | `projectId, sessionId` |
| `project.sessionRemoved` | 会话移出工作区 | `projectId, sessionId` |
| `project.filesChanged` | 已确认来源的项目文件发生变更 | `projectId, paths, kinds` |
