---
name: event-scripts
description: 使用 DSH「事件脚本」配置自动化、创建脚本工作区、编写或调试 TypeScript Hook 时使用。
---

# DSH 事件脚本

一个 Hook 将一个 DSH 事件绑定到一个 TypeScript 入口。一个脚本工作区可以管理多个 Hook。

## 编写脚本

先读共享 SDK 的 `index.d.ts`。事件、接口及行为以类型声明和 JSDoc 为准。

| 从哪里找 | 声明文件 |
| --- | --- |
| DSH 主目录（默认 `~/.dsh`） | `$DSH_HOME/data/dsh-plugin-event-scripts/node_modules/dsh-event-scripts/index.d.ts` |
| 脚本工作区根目录 | `../../node_modules/dsh-event-scripts/index.d.ts` |

除非用户要求调试插件本身，不查插件源码、构建产物或 DSH 源码，不解包应用。SDK 无法满足需求时，说明缺口，先确认再改用其他方案。

## 按需查阅

- [选择事件与使用上下文](references/scripts/context.md)
- [声明变量与共享状态](references/scripts/variables.md)
- [定位、创建或重命名工作区](references/scripts/project.md)
- [创建、修改或解除 Hook 绑定](references/scripts/hooks.md)

## 使用界面

- [管理工作区与 Hook](references/user/workbench.md)
- [查看调试日志](references/user/debug.md)
