---
name: event-scripts
description: 在 DSH「事件脚本」工作区编写、修改或排查 TypeScript Hook 时使用。
---

| 主题 | 说明 |
| --- | --- |
| **项目简介** | 每个脚本工作区都是独立的 Node.js + TypeScript 项目。事件触发时，插件调用绑定脚本默认导出的异步函数。 |
| **打开工作区** | 在「事件脚本 → 工作台」选中目标工作区，点击「在 DSH 中打开」。 |
| **工作目录** | `$DSH_HOME/data/dsh-plugin-event-scripts/workspaces/<id>/`（`DSH_HOME` 默认 `~/.dsh`） |
| **代码位置** | 新入口放在 `src/hooks/`，共用代码放在 `src/utils/`。 |
| **事件绑定** | 工作台生成的 `sdk/bindings.d.ts` 记录事件与入口文件的对应关系。 |
| **共享 SDK** | 从工作区根目录读取 `../../node_modules/dsh-event-scripts/index.d.ts`。 |
| **类型查询** | 用 `EventData` 选事件，查 `EventOf`、`Context` 和 `Handler` 确认事件参数、上下文和函数签名。 |
