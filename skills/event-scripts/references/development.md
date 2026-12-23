# 脚本开发

在用户指定的脚本工作区直接读写文件。**工作区名称、用已有还是新建，以及新 Hook 的名称、用途、监听事件和入口由用户指定。仅询问缺项，等答复后再创建。** 事件未定时，先查 SDK 给出候选。

## 定位项目

插件数据目录为 `$DSH_HOME/data/dsh-plugin-event-scripts/`，`DSH_HOME` 默认 `~/.dsh`。

| 位置 | 用途 |
| --- | --- |
| `projects.json` | 按名称查工作区 ID、事件和入口 |
| `workspaces/<id>/` | 项目根目录，以下路径相对该目录 |
| `../../node_modules/dsh-event-scripts/index.d.ts` | 共享 SDK。读 `EventData`、`EventOf`、`Context` 和 `Handler` 确定事件和类型 |
| `src/hooks/`、`src/utils/` | 脚本入口、共用代码 |
| `sdk/bindings.d.ts` | 本项目的入口类型约束 |

修改已有 Hook，直接编辑绑定的入口。按 `dsh-event-scripts` 的 `Handler` 类型默认导出异步函数。

新建工作区或添加 Hook 时，读 [文件创建](create.md)。
