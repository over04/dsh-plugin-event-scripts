# 文件读写与版本冲突

## 文件读取

`tree` 列出目录和文件。`read` 使用相对于脚本工作区根目录的路径，返回文件内容和版本。

```json
{"action":"read","workspace":"写作","file":"src/hooks/check-input.ts"}
```

## 写入条件

| 操作对象 | 版本来源 | 提交字段 |
| --- | --- | --- |
| 工作区配置或绑定 | `list` 返回的工作区版本 | `expected` |
| 已有文件，包括 `add` 创建的入口 | `read` 返回的文件版本 | `revision` |
| 新文件 | 路径尚未占用 | `revision` 取值为 `"new"` |

`save` 仅写入 `src/` 或 `tests/` 下的文本文件。`text` 须包含完整文件内容，单个文件上限为 1 MiB。

```json
{
  "action": "save",
  "workspace": "写作",
  "file": "src/hooks/check-input.ts",
  "revision": "read 返回的文件版本",
  "text": "import type { Handler } from 'dsh-event-scripts'\n\nconst handler: Handler<'input.enter'> = async event => event\n\nexport default handler\n"
}
```

## 冲突处理

版本冲突时停止写入，重新读取对应的配置或文件。修改内容不重叠时，合并后使用最新版本保存。修改范围重叠时，由用户确定保留的内容。

---

[技能目录](../../SKILL.md) · [绑定](hooks.md) · [测试用例](../testing/cases.md) · [故障处理](../testing/diagnose.md)
