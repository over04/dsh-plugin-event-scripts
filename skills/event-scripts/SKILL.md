---
name: event-scripts
description: 使用 DSH「事件脚本」配置自动化、创建脚本工作区、编写或调试 TypeScript Hook 时使用。
---

# DSH 事件脚本

用 TypeScript 处理 DSH 事件，例如在发送前整理提示词，或用斜杠命令执行脚本。

一个 **Hook** 把一个事件绑定到一个脚本入口。一个**脚本工作区**可以管理多个 Hook。

## 使用插件

- [管理工作区与 Hook](references/user/workbench.md)
- [查看调试日志](references/user/debug.md)

## 编写脚本

### 共享 SDK

修改脚本前，先读 SDK 目录下的 `index.d.ts`，了解脚本结构。

| 路径基准 | SDK 目录 |
| --- | --- |
| DSH 主目录 | `$DSH_HOME/data/dsh-plugin-event-scripts/node_modules/dsh-event-scripts/` |
| 脚本工作区根目录 | `../../node_modules/dsh-event-scripts/` |

`DSH_HOME` 默认为 `~/.dsh`。

### 工作区与 Hook

- [定位项目、创建工作区与改名](references/scripts/project.md)
- [创建、修改和解除 Hook 绑定](references/scripts/hooks.md)
