[设计目录](../../EVENT-CTX-PLAN.md)

<a id="objects"></a>
# 1. 函数入口与对象归属

`ctx` 只声明方法。方法返回事件绑定的对象；对象持有数据、关联对象和业务行为。以下示例读取模型设置，并将一次输入替换为两条消息。

```ts
function inspect_models(ctx: Context<"input.beforeSubmit">) {
  const settings = ctx.get_settings()
  const providers = settings.providers
  const models = settings.get_models()
  const session = ctx.get_session()
  const selected = session.selected_model
  return { providers, models, model: selected ? settings.get_model(selected) : null }
}

export default async function split(event: Incoming, ctx: Context<"input.beforeSubmit">) {
  if (event.text !== "split") return event
  const { submission } = ctx.get_run()
  submission.send("需求分析。")
  submission.send("实现方案。")
  return null
}
```

### 入口与职责

| 根方法 | 可用事件 | 返回对象及其职责 |
| --- | --- | --- |
| `ctx.get_settings()` | 所有事件 | `Settings`：授权配置快照。服务方拥有模型，模型拥有模态、上下文上限和估算能力。 |
| `ctx.get_run()` | 所有事件 | `HookRun`：本次执行、脚本绑定、来源、临时资源。仅投递事件装配 `submission`。 |
| `ctx.get_session()` | 会话事件 | `Session`：会话项目、工作目录、消息、轮次、队列和会话状态。 |
| `ctx.get_client()` | 客户端事件 | `ClientSnapshot` 记录窗口身份。活动窗口提供 `Client` 的交互行为；输入事件另有版本化草稿。 |
| `ctx.get_project()` | DSH 项目事件 | `Project` 拥有根目录和成员会话。会话通过 `session.project` 引用所属项目。关闭事件仅返回 `ProjectSummary`。 |
| `ctx.get_workspace()` | 脚本工作区及绑定事件 | `ScriptWorkspace` 是事件涉及的工作区，删除后只提供 `WorkspaceSummary`。脚本执行位置由 `run.hook.workspace` 指明。 |

**命名规则。** 对象和单值使用单数，集合使用复数。`session.turn` 是触发轮次，`session.turns` 是可查阅的轮次集合。`settings.providers` 是已加载的数据，`settings.get_models()` 是从这些数据推导的结果。读取方法用 `get_`，设置值用 `set_`，业务动作使用 `send`、`save`、`quote` 等动词。SDK 成员采用蛇形命名；事件名及已有事件载荷沿用原协议。

<a id="settings"></a>
### 1.1 设置、服务方与模型

```text
ctx.get_settings() → Settings
  └─ providers: Provider[]
       └─ models: Model[]
            ├─ model_id / name / modalities / context_limit
            └─ estimate_tokens(text)
```

`Settings` 只持有 `providers`。模型定义只存于各自的 `Provider.models`。读取单个服务方使用 `settings.get_provider(id)`，读取其模型使用 `provider.models`。跨服务方查询由 `Settings` 实现。

```ts
interface ModelRef { readonly provider_id: string; readonly model_id: string }
interface Model extends ModelRef {
  readonly name: string; readonly modalities: readonly string[]
  readonly context_limit: number | null
  estimate_tokens(text: string): number
}
interface Provider {
  readonly id: string; readonly name: string; readonly models: readonly Model[]
}

class Settings {
  readonly providers: readonly Provider[]

  constructor(providers: readonly Provider[]) {
    this.providers = Object.freeze([...providers])
    Object.freeze(this)
  }

  get_provider(id: string): Provider | null {
    return this.providers.find(provider => provider.id === id) ?? null
  }

  get_models(): readonly Model[] {
    return Object.freeze(this.providers.flatMap(provider => provider.models))
  }

  get_model(ref: ModelRef): Model | null {
    const provider = this.get_provider(ref.provider_id)
    return provider?.models.find(model => model.model_id === ref.model_id) ?? null
  }
}
```

- **数据装配。** 宿主从服务方配置及模型目录提取公开字段，校验服务方 ID 唯一、模型归属正确、同一服务方内模型 ID 唯一。适配器冻结模型、模态数组、模型列表及服务方对象后构造 `Settings`。凭据、认证头和原始配置不进入脚本。
- **对象复用。** `get_models()` 按配置顺序展开集合，结果与 `provider.models` 引用同一组模型实例。不同服务方的同名模型分别保留。空目录返回空列表；单项未命中返回 `null`。
- **引用归属。** `session.selected_model`、`agent.effective_model`、`step.locked_model` 分别保存会话选择、代理生效、步骤锁定的 `ModelRef`。历史引用保留原始标识，不随设置变化重新绑定。

### 1.2 按事件授予对象能力

根方法无参数，仅读取事件已绑定的对象。所有入口均为方法声明。事件缺少对应资源时，类型与运行时同时省略该方法。以下声明覆盖文中示例，完整映射由事件注册表生成。

```ts
interface BaseContext<R extends HookRun = HookRun> {
  get_settings(): Settings
  get_run(): R
}
interface SessionAccess<S extends Session = Session> { get_session(): S }
interface ClientAccess<D extends Draft = Draft> { get_client(): Client & { readonly draft: D } }
interface ProjectAccess { get_project(): Project }
interface WorkspaceAccess { get_workspace(): ScriptWorkspace }

type SessionAtStep = Session & { readonly turn: Turn & { readonly step: Step } }
type SessionAtStream = Session & { readonly turn: Turn & {
  readonly step: Step & { readonly attempt: Attempt } } }
type WritableSession = WithWrite<Session> & { readonly project: WithWrite<Project> | null }
type WriteRun = HookRun & { readonly hook: WithWrite<Hook> }
type SendRun = WriteRun & { readonly submission: Submission }
type SendContext = BaseContext<SendRun> & SessionAccess<WritableSession>
type EditContext = BaseContext<WriteRun> & SessionAccess<WritableSession> & ClientAccess<EditableDraft>

interface EventContexts {
  "input.beforeSubmit": SendContext & ClientAccess
  "input.enter": SendContext & ClientAccess
  "prompt.beforeSend": BaseContext<SendRun> & SessionAccess<WritableSession & SessionAtStep>
  "command.invoked": SendContext
  "draft.changed": EditContext
  "draft.selectionChanged": EditContext
  "prompt.afterSend": BaseContext & SessionAccess<SessionAtStep & { readonly message: Message }>
  "usage.stepRecorded": BaseContext & SessionAccess<SessionAtStep>
  "stream.textDelta": BaseContext & SessionAccess<SessionAtStream>
  "ui.panelOpened": BaseContext & { get_client(): Client }
  "connection.disconnected": BaseContext & { get_client(): ClientSnapshot }
  "project.opened": BaseContext & ProjectAccess
  "project.closed": BaseContext & { get_project(): ProjectSummary }
  "workspace.renamed": BaseContext & WorkspaceAccess
  "workspace.removed": BaseContext & { get_workspace(): WorkspaceSummary }
}
type Context<K extends keyof EventContexts> = EventContexts[K]
```

一次执行内，相同身份始终对应同一实例。`step.turn === turn`、`turn.session === session`、`submission.session === session`。根方法与已加载属性均不发起 RPC。按 ID 查阅历史对象使用所属集合的 `get(key)`，返回 `Promise<T | null>`。
