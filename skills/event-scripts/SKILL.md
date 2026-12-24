---
name: event-scripts
description: 用于配置 DSH 事件脚本、管理脚本工作区、编写与调试 TypeScript Hook。
---

# DSH 事件脚本

每个 Hook 将一个 DSH 事件绑定到一个 TypeScript 入口文件。

## 操作要求

1. 使用 `list` 确定目标工作区。用户未指定时，须确认使用已有工作区或新建工作区。
2. 编写前通过 `sdk` 查阅类型声明，通过 `events` 和 `describe` 核对事件。创建入口前须确认 Hook 名称、事件和文件名。
3. 修改前读取最新版本。变更触发时机、统计范围、阈值或数据保存方式须经用户同意。
4. 每个已勾选的入口均须有测试断言。交付前执行 `verify` 和 `status`，按[验收条件](references/testing/verify.md)核对版本。交付说明须列明验收结果、用例数、断言数、未覆盖的入口和运行状态。

## 权限限制

- 脚本操作仅限用户指定的工作区、公开 SDK 和 `event_scripts` 工具。技能文档通过目录中的相对链接读取。
- 禁止探测内部 HTTP 接口、查找凭据、读取插件或宿主实现及其他会话记录、解包应用、修改索引或文件时间、启动、停用或重新安装插件。禁止绕过权限限制。
- SDK 缺少所需功能、权限不足或宿主未就绪时，须说明原因和影响，等待用户决定。删除和修复须由用户确认，工作区由用户开启。

## 文档目录

### 脚本开发

- [脚本工作区](references/scripts/project.md)
- [Hook 绑定](references/scripts/hooks.md)
- [文件读写与版本冲突](references/scripts/files.md)
- [事件类型与返回值](references/scripts/events.md)
- [SDK 与脚本入口](references/scripts/context.md)
- [共享变量与作用域](references/scripts/variables.md)
- [脚本参数与生效范围](references/scripts/config.md)
- [请求用量与缓存命中率](references/scripts/usage.md)
- [命令、消息投递与附件](references/scripts/delivery.md)

### 测试与交付

- [模拟测试用例](references/testing/cases.md)
- [验收条件与运行状态](references/testing/verify.md)
- [故障诊断与修复](references/testing/diagnose.md)

### 用户操作

- [工作台与回收站](references/user/workbench.md)
- [调试日志与执行记录](references/user/debug.md)
- [本地命令行](references/user/cli.md)
