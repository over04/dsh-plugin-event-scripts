# Hook 绑定

## 入口文件

`workspace`、`hook` 和 `event` 分别指定工作区、Hook 名称和监听事件。`expected` 使用 `list` 返回的最新工作区配置版本。

| 操作 | `file` 参数 | 文件处理 |
| --- | --- | --- |
| `add` | 不含扩展名的文件名 | 在 `src/hooks` 下创建 `.ts` 文件并写入模板 |
| `bind` | 工作区内的相对路径 | 绑定已有文件，保留原始内容 |

已有入口须为尚未绑定的 `.ts` 或 `.mts` 普通文件。声明文件、符号链接和工作区外的文件均不可用。

### 新建入口

```json
{
  "action": "add",
  "workspace": "写作",
  "expected": "工作区版本",
  "hook": "检查输入",
  "event": "input.enter",
  "file": "check-input"
}
```

### 绑定已有入口

```json
{
  "action": "bind",
  "workspace": "写作",
  "expected": "工作区版本",
  "hook": "检查输入",
  "event": "input.enter",
  "file": "src/hooks/check-input.ts"
}
```

## 绑定修改

`edit` 与 `unbind` 通过 `hook` 或 `hook-id` 定位绑定，两者互斥。存在同名 Hook 时使用 `hook-id`。未指定的字段保持原值。

| `edit` 字段 | 用途 | 示例 |
| --- | --- | --- |
| `name` | 修改名称 | `提交检查` |
| `event` | 更换监听事件，入口类型须与新事件一致 | `input.beforeSubmit` |
| `file` | 更换已有入口 | `src/hooks/submit.ts` |
| `enabled` | 修改 Hook 的勾选状态，参数类型为字符串 | `"true"` 或 `"false"` |
| `command` | 指定 `command.invoked` 的命令名，省略 `/` | `review` |

```json
{"action":"edit","workspace":"写作","expected":"工作区版本","hook":"检查输入","name":"提交检查"}
```

## 解除绑定

`unbind` 保留入口文件。操作完成后，通过 `list` 核对绑定列表。

```json
{"action":"unbind","workspace":"写作","expected":"工作区版本","hook":"提交检查"}
```

---

[技能目录](../../SKILL.md) · [事件类型](events.md) · [文件版本](files.md) · [验收条件](../testing/verify.md)
