[设计目录](../../EVENT-CTX-PLAN.md)

<a id="submission"></a>
# 3. 消息、内容与投递

`Message` 是已经发生的会话记录，`Content` 是可复用的消息内容，`Submission` 是一次待处理的用户提交。只有 `Submission` 接受待发送内容。历史消息、目录摘要和会话本身均无发送权。

```ts
type Mode = "queue" | "steer"
type Part = string | Attachment | Reference | Quote
type Original = Exclude<Part, string>
type Range16 = Readonly<{ start: number; end: number }>
interface Incoming { readonly text: string; readonly parts: readonly Part[];
  readonly attachments: readonly Attachment[]; readonly mode: Mode }

class Content {
  readonly parts: readonly Part[]
  constructor(...parts: Part[]) {
    this.parts = Object.freeze([...parts])
    Object.freeze(this)
  }

  get_originals(): readonly Original[] {
    return Object.freeze(this.parts.filter((p): p is Original => typeof p !== "string"))
  }

  get_attachments(): readonly Attachment[] {
    return Object.freeze(this.get_originals().filter((p): p is Attachment =>
      p.kind === "image" || p.kind === "file"))
  }

  get_images() { return this.#select("image") }
  get_files() { return this.#select("file") }
  get_references() { return this.#select("reference") }
  get_quotes() { return this.#select("quote") }

  #select<K extends Original["kind"]>(kind: K) {
    return Object.freeze(this.get_originals().filter(
      (p): p is Extract<Original, { kind: K }> => p.kind === kind))
  }
}

declare class Message {
  private constructor()
  readonly id: Id<"message">; readonly session: Session; readonly seq: number
  readonly text: string; readonly content: Content
  quote(range?: Range16): Quote
  get_neighbors(range: { before: number; after: number }): Promise<readonly Message[]>
}

declare class Submission {
  private constructor()
  readonly session: Session; readonly content: Content
  readonly intents: readonly Pending[]
  mode: Mode
  original_policy: "first" | "each" | "manual" | "drop"
  dispatch_policy: "enqueue" | "after_success"
  send(content: Part | Content): Pending
  request_confirmation(plan: CommandCall | SkillDraft): Pending
  stage_execution(plan: AutomatedCommand): Pending
  preview(): Promise<Preview>
  discard(): void
}
type Pending = Readonly<{ index: number; kind: "message" | "command" | "skill" }>
type Preview = Readonly<{ errors: readonly string[]; message_count: number; bytes: number }>
```

**投递规则由 `Submission` 维护。** `send` 同步登记一条内容，返回含序号的 `Pending`，不立即入队。`preview` 校验内容、路由、原件和配额。`mode`、`original_policy`、`dispatch_policy` 默认分别为 `queue`、`first`、`enqueue`，首次登记后锁定选项。`discard` 清空未提交意图并解除锁定。提交权仅属于宿主。

| 状态 | 允许的变化 |
| --- | --- |
| 空 | 设置投递选项；登记消息、命令或技能 |
| 已登记普通消息 | 按序追加消息；每次提交最多 8 条，正文合计不超过 64 KiB。空白且无有效内容时返回 `EMPTY_INPUT` |
| 已登记插话、命令或技能 | 仅允许一项，禁止追加或混用 |
| 已结束 | 所有写入失效，迟到操作返回 `CONTEXT_CLOSED` |

**普通输入返回值。** 返回事件时撤销待投递内容并继续原处理链；返回 `null` 时拦截原输入，有待投递内容则确认替换。异常、取消、超时和校验失败均撤销未提交意图。自定义命令返回 `null` 表示完成；返回 `{ kind: "error", text }` 撤销意图并保留草稿。

**顺序。** `enqueue` 按登记顺序入队。`after_success` 在匹配前一条消息 ID、回答已提交且轮次正常结束后才投递下一条。失败、取消、空轮或关联不明时暂停。`steer` 限单条消息，仅支持 `enqueue`。

**原件。** `first` 将未显式使用的原件按原序放入首条；`each` 逐条补齐且不重复；`manual` 要求每件至少出现一次，否则返回 `UNASSIGNED_PART`；`drop` 允许遗漏，需独立授权。重复使用按原件身份判断，不按文件名去重。
