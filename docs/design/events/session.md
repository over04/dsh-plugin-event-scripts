# 请求、会话、协作与用量

[设计目录](../../../EVENT-CTX-PLAN.md) · [已接通事件](../../../src/shared/events.ts)

| 事件全名 | 触发条件 | event 字段 |
| --- | --- | --- |
| `request.preparing` | 准备本次模型请求 | `turn, step, attempt` |
| `request.headerChanged` | 请求头配置快照更新，不含认证信息 | `reason, startsSeries` |
| `request.contextChanged` | 路由或上下文容量更新 | `provider, model, contextLimit?` |
| `request.failed` | 单次请求失败，后续仍可重试 | `turn, step, attempt, errorCode` |
| `request.retryScheduled` | 确定将重试 | `turn, step, attempt, delayMs` |
| `request.retryStarted` | 等待结束，开始重试 | `turn, step, attempt` |
| `schedule.created` | 新建定时任务 | `scheduleId, nextAt` |
| `schedule.changed` | 修改时间或规则 | `scheduleId, changedFields, nextAt?` |
| `schedule.paused` | 暂停定时任务 | `scheduleId` |
| `schedule.resumed` | 恢复定时任务 | `scheduleId, nextAt` |
| `schedule.removed` | 定时任务被移除 | `scheduleId` |
| `session.started` | 新会话首次启动 | `sessionId, agentId` |
| `session.resumed` | 恢复已有会话，不重放旧脚本 | `sessionId, lastSeq` |
| `session.titleChanged` | 标题真正写入，包括自动命名 | `previous, title` |
| `session.cwdChanged` | 当前工作目录切换 | `previous, cwd` |
| `session.rootChanged` | DSH 项目根目录变化 | `oldRoot, root` |
| `session.presetChanged` | Agent 预设切换 | `oldPresetId, presetId` |
| `session.permissionChanged` | 权限预设切换 | `previous, current` |
| `session.sandboxChanged` | 执行沙箱模式变化 | `oldMode, mode` |
| `subagent.catalogChanged` | 可选子代理目录变化 | `addedIds, removedIds` |
| `subagent.descriptorChanged` | 子代理描述变化 | `agentId, changedFields` |
| `subagent.modelPolicyChanged` | 子代理选模策略变化 | `agentId, policyId` |
| `team.memberJoined` | 成员加入 | `teamId, memberId` |
| `team.memberLeft` | 成员离开 | `teamId, memberId` |
| `team.modeChanged` | 团队模式发生变化 | `teamId, mode` |
| `team.messageQueued` | 协作消息已排队 | `teamId, messageId, recipientId` |
| `team.messageDelivered` | 协作消息已送达 | `teamId, messageId, recipientId` |
| `team.taskChanged` | 任务状态或负责人变化 | `teamId, taskId, status, ownerId?` |
| `ui.panelOpened` | 展开面板 | `panelId` |
| `ui.panelClosed` | 关闭面板 | `panelId` |
| `ui.tabChanged` | 切换页签 | `panelId, tabId` |
| `ui.themeChanged` | 主题切换 | `previous, theme` |
| `ui.localeChanged` | 界面语言变化 | `previous, locale` |
| `ui.actionInvoked` | 用户点击预注册的原生动作 | `actionId, viewId` |
| `usage.stepRecorded` | 本步实测用量到账 | `turn, step, usage` |
| `usage.turnSummed` | 一轮用量汇总，标明缺失项 | `turn, usage, partial` |
| `usage.contextNearLimit` | 本轮上下文占用首次超过设定值 | `used, limit, threshold` |
| `usage.budgetCrossed` | 统计周期内首次越过预算 | `period, unit, used, threshold` |
| `workflow.runStarted` | 工作流开始 | `workflowId, runId` |
| `workflow.runEnded` | 工作流结束 | `workflowId, runId, status` |
| `workflow.agentStarted` | 某个代理开始参与工作流 | `runId, agentId` |
| `workflow.agentEnded` | 某个代理完成其工作 | `runId, agentId, status` |
| `workspace.created` | 新建脚本工作区 | `workspaceId, name` |
| `workspace.renamed` | 脚本工作区重命名 | `workspaceId, previous, name` |
| `workspace.enabled` | 手动开启脚本工作区 | `workspaceId` |
| `workspace.disabled` | 手动停用脚本工作区 | `workspaceId` |
| `workspace.removed` | 删除脚本工作区 | `workspaceId` |
