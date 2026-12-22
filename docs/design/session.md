[设计目录](../../EVENT-CTX-PLAN.md)

<a id="usage"></a>
# 2. 会话、执行历史与用量

`Session`、`Turn`、`Step` 和 `Attempt` 各自持有不可变的 `Usage` 值。历史集合按父对象约束查询范围。一次查询返回可继续使用的实体，后续操作无需重复传入父对象 ID。

```ts
declare const identity: unique symbol
type Id<K extends string> = string & { readonly [identity]: K }
interface Collection<Key, T, Filter = never> {
  get(key: Key): Promise<T | null>
  query(filter?: Filter): AsyncIterable<T>
}
interface Agent { readonly effective_model: ModelRef | null }
interface ContextWindow { readonly limit_tokens: number | null; readonly remaining_tokens: number | null;
  readonly ratio: number | null; readonly estimated: boolean }
interface Session extends StorageOwner {
  readonly id: Id<"session">; readonly title: string; readonly cwd: Directory
  readonly selected_model: ModelRef | null; readonly agent: Agent | null
  readonly project: Project | null; readonly catalog: SessionCatalog
  readonly usage: Usage; readonly context: ContextWindow
  readonly turns: Collection<number, Turn, TurnFilter>
  readonly messages: Collection<Id<"message">, Message, MessageFilter>
  readonly commands: CommandCatalog; readonly skills: SkillCatalog
}
interface Turn {
  readonly number: number; readonly session: Session; readonly usage: Usage
  readonly steps: Collection<number, Step>
}
interface Step {
  readonly number: number; readonly turn: Turn; readonly usage: Usage
  readonly attempts: Collection<Id<"attempt">, Attempt>; readonly locked_model: ModelRef | null
}
interface Attempt {
  readonly id: Id<"attempt">; readonly step: Step; readonly usage: Usage | null
}
interface Usage {
  readonly input_tokens: number | null; readonly output_tokens: number | null
  readonly cached_input_tokens: number | null; readonly reasoning_tokens: number | null
  readonly total_tokens: number | null; readonly partial: boolean; readonly as_of: number
}
interface TurnFilter { reason?: string; period?: Period }
interface MessageFilter { role?: "user" | "assistant" | "tool"; turn?: number;
  before_seq?: number; after_seq?: number; text?: string; order?: "asc" | "desc"; limit?: number }

function usage_at_step(ctx: Context<"usage.stepRecorded">) {
  const session = ctx.get_session()
  const turn = session.turn
  const step = turn.step
  return { session: session.usage, turn: turn.usage, step: step.usage }
}

async function historical_usage(session: Session) {
  const turn = await session.turns.get(3)
  if (!turn) return null
  const step = await turn.steps.get(2)
  return step?.usage.total_tokens ?? null
}
```

- **事件与历史。** 事件绑定的路径为 `session.turn`、`turn.step`、`step.attempt`。历史查询依次使用 `session.turns`、`turn.steps`、`step.attempts`。历史对象不附带隐含的活动子项。集合查询固定读取版本，提前结束迭代即停止取数。
- **统计与容量。** `session.usage.total_tokens` 为累计消耗。`session.context.remaining_tokens` 为上下文余量。`project.sessions.report(period)` 汇总项目内会话，`session.catalog.report(period)` 汇总获准统计的会话。均按结算时间 `[from_ms, to_ms)` 统计，按服务方与模型联合分组。
- **统计口径。** `(session_id, turn, step, attempt_id)` 唯一标识一次请求。流式累计值按序号覆盖，结算后只计一次。仅有步骤汇总时暂用汇总，明细齐全后整体替换。缓存与推理明细不重复相加。缺失值为 `null`，不完整汇总标记 `partial`。
