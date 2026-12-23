---
name: event-scripts
description: 在 DSH「事件脚本」工作区编写、修改或排查 TypeScript Hook 时使用。
---

1. **工作目录**：从「事件脚本 → 工作台 → 在 DSH 中打开」进入目标脚本工作区，只在这里改代码。根目录为 `$DSH_HOME/data/dsh-plugin-event-scripts/workspaces/<id>/`（`DSH_HOME` 默认 `~/.dsh`）。
2. **SDK**：从工作区根目录读 `../../node_modules/dsh-event-scripts/index.d.ts`。查 `EventData` 选事件，按 `EventOf`、`Context` 和 `Handler` 编写脚本。
3. **项目简介**：每个工作区是独立的 Node.js + TypeScript 项目。事件触发时，插件调用绑定入口默认导出的异步函数。新入口放 `src/hooks/`，共用代码放 `src/utils/`。工作台生成的 `sdk/bindings.d.ts` 记录事件与入口的对应关系，勿手改。
