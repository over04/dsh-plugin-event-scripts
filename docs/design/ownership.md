[设计目录](../../EVENT-CTX-PLAN.md)

<a id="ownership"></a>
# 7. 对象职责与复用

```ts
type Period = Readonly<{ from_ms: number; to_ms: number }>
type ModelUsage = Readonly<{ model: ModelRef; usage: Usage }>
type Report = Readonly<{ usage: Usage; by_model: readonly ModelUsage[] }>
interface SessionCatalog extends Collection<Id<"session">, SessionSummary, SessionFilter> {
  report(period: Period): Promise<Report>
}
interface SessionFilter { project_id?: Id<"project">; title?: string; archived?: boolean }
interface ProjectSummary { readonly id: Id<"project">; readonly name: string }
interface Project extends ProjectSummary, StorageOwner {
  readonly root: Directory; readonly sessions: SessionCatalog
  readonly catalog: Collection<Id<"project">, ProjectSummary>
}
interface SessionSummary { readonly id: Id<"session">; readonly title: string;
  readonly project_id: Id<"project"> | null; readonly reference: Reference | null }
interface WorkspaceSummary { readonly id: Id<"workspace">; readonly name: string; readonly enabled: boolean }
interface ScriptWorkspace extends WorkspaceSummary {
  readonly root: Directory; readonly catalog: Collection<Id<"workspace">, WorkspaceSummary>
  readonly hooks: Collection<Id<"hook">, HookSummary>
}
interface HookSummary { readonly id: Id<"hook">; readonly name: string; readonly entry: string }
interface Hook extends HookSummary, StorageOwner { readonly workspace: ScriptWorkspace;
  readonly config: Readonly<Record<string, Json>> }
interface HookRun {
  readonly id: Id<"run">; readonly root_id: Id<"root">; readonly hook: Hook
  readonly deadline_ms: number; readonly signal: AbortSignal; readonly media: MediaFactory
}
interface ClientSnapshot {
  readonly id: Id<"client">; readonly locale: string; readonly theme: string
}
interface Client extends ClientSnapshot {
  notify(message: string): void
  start_progress(title: string, total: number): Progress
  show_card(text: string): Card
}
interface Progress { advance(delta: number): void; finish(): void; fail(reason: string): void }
interface Card { update(text: string): void; close(): void }
interface MediaFactory {
  bytes(name: string, mime: string, data: Uint8Array): MediaSource
  base64(name: string, mime: string, data: string): MediaSource
  upload(token: Id<"upload">): MediaSource
  url(address: string): MediaSource
}
```

`session.catalog`、`project.catalog`、`workspace.catalog` 分别查询同类资源的授权摘要。`project.sessions` 只含该项目成员。摘要不具有发送、编辑和存储权限，目录查询不改变事件绑定。

### 事件域与对象归属

下表定义各事件域的对象归属。注册表按事件全名声明实际提供的对象和权限。缺少归属信息时只传递事件事实；移除、关闭、断线事件使用最后的授权快照，禁止回退到其他活动对象。

| 事件前缀 | 对象路径 | 行为与约束 |
| --- | --- | --- |
| `input`、`draft`、`attachment`、`ref`、`quote` | `client.draft.content`、`client.draft.selection` | `Content.parts` 保存有序原件。`get_images()`、`get_files()`、`get_references()`、`get_quotes()` 按类型筛选。只有投递事件提供 `run.submission`。 |
| `command`、`skill` | `session.commands`、`session.skills` | 目录持有定义。`prepare()` 创建调用计划；脚本命令的 `command.invoked` 可登记投递，原生命令的 `beforeDispatch` 只允许准入判定。 |
| `session`、`conversation` | `session`、`session.project` | 会话拥有历史与工作目录。视图切换绑定目标会话；分叉保留父会话标识。关闭视图不改变代理生命周期。 |
| `turn`、`step`、`prompt` | `session.turn`、`turn.step` | `turn.steps` 保存本轮步骤。生成前通过 `run.submission` 访问待处理消息；生成后读取 `session.message`。 |
| `request`、`stream` | `step.attempts`、`attempt.stream` | 每次重试建立独立 `Attempt`。`stream` 持有序号、文本块、耗时与结束原因，按尝试标识收集增量。 |
| `assistant`、`message`、`feedback` | `session.messages`、`message.ratings` | 已提交的 `Message` 可摘录；未提交的内容属于请求尝试。评分归属对应消息，独立反馈归属 `session.feedback`。 |
| `inbox` | `session.queue.items`、`session.deliveries` | `queue.get_position(id)` 从队列计算位置。`Delivery` 持有投递状态、消息 ID、命令结果和失败原因。 |
| `model` | `settings.providers`、`provider.models` | `session.selected_model` 记录选择，`settings.get_model(ref)` 获取定义。`model.estimate_tokens(text)` 只在本地估算。 |
| `usage`、`context` | `attempt.usage`、`step.usage`、`turn.usage`、`session.usage` | 消耗按归属逐级汇总；`session.context` 持有容量、占用、压缩和裁剪记录。 |
| `agent`、`subagent` | `session.agent`、`agent.children`、`agent.tools` | `agent.get_available_tools()` 按声明及授权筛选。子代理目录和实际创建的子代理分别归属 `agent.presets` 和 `agent.children`。 |
| `tool`、`approval` | `step.tool_calls`、`session.approvals` | `session.get_tool_calls(filter)` 跨步骤检索。`Approval` 可关联某次调用；审核事件不授予代替用户确认的权限。 |
| `artifact` | `session.artifacts` | `Artifact` 记录来源、格式、大小与可用状态，实现 `MediaSource`。 |
| `goal`、`plan`、`team` | `session.goal`、`session.plan`、`session.team` | `goal.changes` 保存历史。`plan.get_progress()` 由 `plan.todos` 计算。`team.get_workload(member)` 汇总 `team.tasks`。 |
| `job`、`schedule`、`workflow` | `session.jobs`、`session.schedules`、`session.workflows` | 任务保存退出状态。`schedule.get_next_run(after)` 按规则计算。`workflow.runs` 保存流程执行记录，区别于脚本的 `HookRun`。 |
| `connection`、`ui`、`editor` | `client`、`client.panels`、`client.editor` | 编辑器文档持有版本、选区与诊断。可交互窗口创建 `Progress` 或 `Card`，更新与关闭归返回实例。断线只提供快照。 |
| `project` | `project.sessions`、`project.root` | 项目拥有成员会话与文件树。会话移出后按事件的项目 ID 定位原项目。 |
| `workspace`、`hook` | `workspace.hooks`、`workspace.root` | 事件工作区持有绑定列表与脚本文件树。`run.hook` 持有执行配置和共享状态。脚本文件的 UTF-8 文本读取上限为 1 MiB。 |
