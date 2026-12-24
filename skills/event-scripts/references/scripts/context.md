# SDK 与脚本入口

## 类型声明

`sdk` 返回当前版本的类型声明和 JSDoc。`search` 将结果限制为包含指定文本的行。

```json
{"action":"sdk","search":"input.enter"}
```

## 入口函数

入口文件须默认导出处理函数。`Handler` 的事件名须与绑定一致，TypeScript 据此推断参数和返回值的类型。除运行时对象 `Content` 外，其他声明均通过 `import type` 导入。

```ts
import type { Handler } from 'dsh-event-scripts'

const handler: Handler<'input.enter'> = async (event, ctx) => {
  ctx.get_run().log.info('收到回车输入')
  return event
}

export default handler
```

## 上下文方法

`ctx` 仅提供当前事件允许访问的资源。联合类型应依据 `kind` 判断具体类型，不得使用类型断言访问未提供的对象。

| 资源 | 方法 |
| --- | --- |
| 本次执行与日志 | `get_run()` |
| 脚本参数与模型目录 | `get_config()`、`get_settings()` |
| 通知与共享变量 | `get_client()`、`get_vars(schema)` |
| 会话、轮次、步骤和模型请求尝试 | `get_session()`、`get_turn()`、`get_step()`、`get_attempt()` |
| 消息、待发送内容和媒体 | `get_message()`、`get_submission()`、`get_media()` |
| 所属项目和关联会话标识 | `get_project()`、`get_session_ref()` |
| 执行脚本的工作区和事件涉及的工作区 | `get_script_workspace()`、`get_workspace()` |

## 资源访问规则

- `get_settings().get_model(ref)` 使用服务方和模型标识查询模型。`context_limit` 为 `null` 表示上下文上限未知。
- `get_session()` 返回当前会话。`kind` 为 `project` 时，`project` 指向所属项目。独立会话的 `kind` 为 `standalone`。
- 会话、轮次、步骤和模型请求分别记录用量。未提供的数值为 `null`。
- `get_workspace().root` 提供 `list()` 和 `get_file(path)`，读取事件涉及的工作区目录和文件。
- 会话事件的通知发往来源会话。项目、脚本工作区、绑定和编辑事件的通知显示在在线客户端。

---

[技能目录](../../SKILL.md) · [事件类型](events.md) · [变量](variables.md) · [配置](config.md)
