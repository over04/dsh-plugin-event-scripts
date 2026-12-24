# 命令、消息投递与附件

## 斜杠命令注册

`command.invoked` 处理已注册的斜杠命令。`command` 参数省略开头的 `/`。用户执行 `/review` 时，处理函数通过 `event.rawInput` 读取原始参数。

```json
{
  "action": "add",
  "workspace": "写作",
  "expected": "工作区版本",
  "hook": "审阅文稿",
  "event": "command.invoked",
  "command": "review",
  "file": "review"
}
```

## 顺序投递

`input.beforeSubmit` 可用多条消息替换一次普通提交。`send()` 暂存消息，处理函数返回 `null` 后，宿主才受理替换请求。客户端替换提交须经一次性确认。

```ts
import type { Handler } from 'dsh-event-scripts'

const handler: Handler<'input.beforeSubmit'> = async (event, ctx) => {
  if (event.text !== '分步审阅' || event.attachmentCount) return event
  const { submission } = ctx.get_run()
  submission.dispatch_policy = 'after_success'
  submission.send('先列出需要审阅的文件。')
  submission.send('根据文件清单逐项检查。')
  return null
}

export default handler
```

`after_success` 要求上一条消息已收到完整回答、该轮正常结束且会话恢复空闲。脚本发送的消息不再触发输入和提示词处理。

## 附件处理

- 在 `prompt.beforeSend` 或 `command.invoked` 中，`ctx.get_submission().content.get_attachments()` 返回原始附件。
- `original_policy` 可选 `first`、`each` 或 `manual`。`ctx.get_media()` 创建的新增媒体由宿主校验。
- 每次最多投递 8 条消息，文本合计不超过 64 KiB。替换失败时，原输入仍保持拦截状态。

---

[技能目录](../../SKILL.md) · [事件类型](events.md) · [测试用例](../testing/cases.md) · [故障处理](../testing/diagnose.md)
