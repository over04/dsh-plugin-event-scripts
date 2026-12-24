# 输入、内容、命令与技能

[设计目录](../../../EVENT-CTX-PLAN.md) · [已接通事件](../../../src/shared/events.ts)

| 事件全名 | 触发条件 | event 字段 |
| --- | --- | --- |
| `input.enter` | 回车提交；允许修改 text、mode，返回 null 时拦截提交 | `text, mode, attachmentCount` |
| `input.sendClicked` | 用户点击发送按钮，不触发 input.enter | `text, mode, attachmentCount` |
| `input.modeChanged` | 用户切换排队或插话 | `oldMode, mode` |
| `input.pasted` | 粘贴已被编辑器接纳，按文本和附件计数 | `charCount, attachmentCount` |
| `input.submitted` | 原生提交已受理，不等于模型开始响应 | `submissionId, source, mode` |
| `input.rejected` | 客户端拒绝本次提交 | `submissionId, reason` |
| `input.beforeSubmit` | 普通消息入队前，支持回车与按钮提交；允许改写或拦截 | `submissionId, source, mode, parts, text, attachments, refs, quotes` |
| `input.beforePaste` | 粘贴前允许改写纯文本或拒绝本次粘贴 | `text, fileCount, revision` |
| `prompt.beforeSend` | 用户消息出队后、模型请求前；允许修改 text，返回 null 时仅移除当前消息 | `messageId, turn, step, text` |
| `prompt.afterSend` | 对应用户消息的响应流首次开始；重试不重复触发 | `messageId, turn, step, text` |
| `attachment.added` | 用户添加附件到草稿 | `attachmentId, name, size` |
| `attachment.removed` | 从草稿移除附件 | `attachmentId` |
| `attachment.uploadStarted` | 开始上传 | `attachmentId, totalBytes` |
| `attachment.uploadProgress` | 上传进度变化，合并连续更新 | `attachmentId, sentBytes, totalBytes` |
| `attachment.uploaded` | 附件已就绪 | `attachmentId, mime, size` |
| `attachment.failed` | 附件处理或上传失败 | `attachmentId, stage, errorCode` |
| `attachment.beforeAdd` | 通过选择、粘贴或拖放添加附件，上传前允许拒绝该项 | `candidateId, name, mediaType, size, origin` |
| `attachment.ready` | 草稿附件已就绪，包括无需上传的本地图片 | `item, ordinal, revision` |
| `attachment.orderChanged` | 用户重新排列附件 | `orderedIds, revision` |
| `ref.pickerOpened` | 打开 @ 候选菜单 | `query, quoted, revision` |
| `ref.beforeInsert` | 引用候选项已选定，写入草稿前允许拒绝 | `ref, range, revision` |
| `ref.inserted` | 插入文件、目录或会话引用 | `ref, range, revision` |
| `ref.removed` | 从草稿删除一个原子引用 | `occurrenceId, refKind, revision` |
| `ref.resolutionFailed` | 用户提交的引用失效或目标不可访问 | `occurrenceId, code` |
| `quote.inserted` | 用户将所选内容加入草稿引用 | `quoteId, messageId?, range` |
| `quote.removed` | 移除一条引用摘录 | `quoteId, revision` |
| `command.started` | 用户命令开始 | `commandId, name` |
| `command.finished` | 命令结算，无论成败 | `commandId, status, durationMs` |
| `command.failed` | 命令失败时额外通知 | `commandId, errorCode, message` |
| `command.resolved` | 原生仲裁确定命令名称和执行端 | `name, definitionId?, route, acceptsAttachments` |
| `command.beforeDispatch` | 原生命令执行前，具有原子拦截能力时允许拒绝，不允许改写目标 | `name, rawInput?, attachments, route` |
| `command.invoked` | 用户主动执行绑定的脚本命令，支持多条消息投递 | `name, rawInput, text, parts, attachments, refs, quotes` |
| `command.rejected` | 命令语法错误、名称冲突、附件校验失败或执行被拒绝 | `name, code, reason` |
| `command.popupOpened` | 用户实际打开命令选项面板 | `name, viewId` |
| `command.actionInvoked` | 用户确认执行客户端动作 | `name, viewId` |
| `skill.selected` | 斜杠菜单中的技能已选定，尚未执行 | `name, revision` |
| `skill.invoked` | 原生技能指令已关联至用户输入所在步骤 | `name, turn, step` |
