# 脚本工作区

脚本工作区保存源码和 Hook 绑定。DSH 侧栏中的工作区管理会话。

## 工作区查询

`list` 返回工作区列表。指定 `workspace` 时按完整名称匹配。

```json
{"action":"list","workspace":"写作"}
```

| 返回字段 | 含义 |
| --- | --- |
| `workspaces[].root` | 脚本工作区根目录 |
| `workspaces[].revision` | 工作区配置版本 |
| `workspaces[].hooks[].entry` | 入口文件相对于根目录的路径 |

## 工作区管理

| 操作 | 参数与结果 |
| --- | --- |
| `create` | `workspace` 指定新名称。新工作区默认关闭 |
| `rename` | `workspace` 指定原名称，`name` 指定新名称，`expected` 指定当前配置版本 |
| `duplicate` | `name` 指定副本名称。副本默认关闭，工作区与绑定均分配新 ID |
| `export` | 返回脚本包，不含已保存的变量值 |
| `delete` | 提交删除请求。`pending` 表示等待用户在工作台确认 |
| `status` | 返回当前源码版本、验收版本、运行版本及开关状态 |

### 工作区创建示例

```json
{"action":"create","workspace":"写作"}
```

---

[技能目录](../../SKILL.md) · [绑定](hooks.md) · [工作台](../user/workbench.md)
