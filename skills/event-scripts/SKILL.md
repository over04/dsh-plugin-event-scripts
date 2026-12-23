---
name: event-scripts
description: 用 DSH「事件脚本」编写、绑定或调试 TypeScript Hook 时使用，包括拦截输入、改写提示词和自定义斜杠命令。
---

1. **绑定**：请用户在「事件脚本 → 工作台」新建或选中脚本工作区。新 Hook 在「编辑工作区 → 添加 Hook」选事件、创建或绑定文件，再点「在 DSH 中打开」。
2. **编写**：读 `sdk/bindings.d.ts` 找入口，勿手改绑定。按 `dsh-event-scripts` 的 `Handler<'事件名'>` 模板默认导出异步函数。
3. **返回**：`input.enter` 仅回车，`input.beforeSubmit` 覆盖回车和按钮，`prompt.beforeSend` 在发给模型前。三者可改 `text`，返回 `event` 放行、`null` 拦截。`command.invoked` 成功返回 `null`，其余事件只读。
4. **验证**：文件变更会关闭工作区。保存后请用户确认 Hook 已勾选，手动开启工作区总开关，触发一次，在「调试」按 Hook 查看 `ctx.get_run().log.info(...)` 日志。
