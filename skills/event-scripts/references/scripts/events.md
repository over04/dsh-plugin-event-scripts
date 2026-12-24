# 事件类型与返回值

`events` 按名称、标识或字段搜索事件。`describe` 返回指定事件的触发条件、可用资源和操作权限。

```json
{"action":"events","search":"提交"}
```

```json
{"action":"describe","event":"input.beforeSubmit"}
```

## 输入与消息事件

| 事件 | 触发条件 | 允许的操作 |
| --- | --- | --- |
| `input.enter` | 按回车提交 | 修改 `text` 和 `mode`，或拦截提交 |
| `input.sendClicked` | 点击发送按钮 | 只读 |
| `input.beforeSubmit` | 回车或按钮提交前 | 修改 `text` 和 `mode`，或拦截提交 |
| `prompt.beforeSend` | 用户消息即将提交给模型 | 修改 `text` 或移除当前消息，保留原附件 |
| `prompt.afterSend` | 模型开始响应 | 只读，同一条消息仅触发一次 |
| `command.invoked` | 用户执行已绑定的斜杠命令 | 读取参数与附件，处理命令 |

## 处理函数返回值

| 事件类别 | 返回值及效果 |
| --- | --- |
| 可修改事件 | `return event` 将结果传给下一个 Hook。`return null` 终止当前消息的处理，不影响后续消息 |
| 命令事件 | `return null` 表示完成。返回 `{ kind: 'error', text: '原因' }` 表示失败，取消暂存的消息 |
| 只读事件 | 宿主忽略返回值 |

---

[技能目录](../../SKILL.md) · [SDK 与入口](context.md) · [缓存与压缩](usage.md) · [命令与投递](delivery.md)
