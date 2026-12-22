# 事件脚本增强实施计划：领域对象与事件

**接口契约。** 所有脚本统一使用 [SDK 声明](src/shared/hooks.d.ts)。事件目录为实施范围，工作台只列出已接通的事件。宿主适配基线为 DSH `0.3.0-rc.4`。

[已接通事件](src/shared/events.ts) · [运行规则](.agents/development.md) · [使用示例](README.md#快速上手)

## 对象与生命周期

- [函数入口、权限和模型](docs/design/context.md)
- [会话、执行历史与用量](docs/design/session.md)
- [消息、内容与投递](docs/design/submission.md)
- [图片、附件、引用与摘录](docs/design/media.md)
- [命令、技能与确认](docs/design/commands.md)
- [草稿、状态与缓存](docs/design/storage.md)
- [对象职责与复用](docs/design/ownership.md)
- [宿主边界、防递归与验收](docs/design/lifecycle.md)

<a id="events"></a>
## 事件目录

所有事件均包含 `type` 和 `timestamp`。会话事件另含 `sessionId`。字段名末尾的 `?` 表示可选字段。新增事件均为插件拟定义的映射，依赖相应的宿主或客户端能力。

- [输入、内容、命令与技能](docs/design/events/input.md)
- [轮次、流、工具与代理](docs/design/events/turn.md)
- [审批、对话、脚本与项目](docs/design/events/workspace.md)
- [请求、会话、协作与用量](docs/design/events/session.md)
