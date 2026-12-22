[设计目录](../../EVENT-CTX-PLAN.md)

<a id="commands"></a>
# 5. 命令、技能与确认

`Command` 持有规范名、别名、参数规则及附件能力。`prepare` 创建绑定原定义版本的 `CommandCall`。`Skill` 创建 `SkillDraft`。只有原提交对象能将其登记为确认请求，二者都不能作为消息内容发送。

```ts
interface Command {
  readonly name: string; readonly aliases: readonly string[]; readonly accepts_attachments: boolean
  prepare(raw_input: string, attachments?: readonly Attachment[]): CommandCall
}
interface CommandCatalog extends Collection<string, Command, { accepts_attachments?: boolean }> {
  parse(line: string): Promise<CommandCall | null>
}
interface CommandCall { readonly kind: "command"; readonly command: Command;
  readonly raw_input: string; readonly attachments: readonly Attachment[] }
declare class AutomatedCommand implements CommandCall {
  private constructor(); private readonly authority: void
  readonly kind: "command"; readonly command: Command
  readonly raw_input: string; readonly attachments: readonly Attachment[]
}
interface Skill { readonly name: string; prepare(content: Content): SkillDraft }
interface SkillDraft { readonly kind: "skill"; readonly skill: Skill; readonly content: Content }
type SkillCatalog = Collection<string, Skill>

async function propose_goal(event: Incoming, ctx: Context<"input.beforeSubmit">) {
  if (event.text !== "layout") return event
  const session = ctx.get_session()
  const { submission } = ctx.get_run()
  const goal = await session.commands.get("goal")
  if (!goal?.accepts_attachments) return event
  const call = goal.prepare(" 截图与需求文档对应的布局修复", submission.content.get_attachments())
  submission.request_confirmation(call)
  return null
}

// command.invoked：绑定 /split-images，逐图投递。
async function split_images(_event: { name: string }, ctx: Context<"command.invoked">) {
  const { submission } = ctx.get_run()
  const { content } = submission
  const images = content.get_images()
  if (!images.length || images.length !== content.get_originals().length) {
    return { kind: "error", text: "该命令仅接受图片附件。" } as const
  }
  submission.original_policy = "manual"
  submission.dispatch_policy = "after_success"
  for (const image of images) submission.send(image)
  return null
}
```

- **路由。** `submission.send("/compact")` 发送字面文字。`session.commands.parse("/目标 edit 第二版")` 解析别名并保留参数前导空白。命令参数不经 shell 解释，不自动展开会话引用。
- **附件。** `/goal` 创建和编辑允许附件；暂停、恢复、清除及 `/feedback`、`/compact` 不接受附件。`prepare` 校验子命令，宿主提交前再次校验定义版本和原件归属。
- **确认。** `/model`、权限选择及文件选择由发起客户端交互。技能使用 `submission.request_confirmation(skill.prepare(content))`，仅在用户确认后加载。客户端不可用、定义变更或来源关联失败时停止执行。
- **自动执行。** 仅具备来源继承、子操作追踪和幂等能力的宿主适配器可签发 `AutomatedCommand`。`prepare` 的结果通过 `instanceof AutomatedCommand` 收窄后方可登记自动执行，宿主再次核对凭据。原生 `commands.execute` 默认关闭自动执行；自定义命令只接受用户直接调用。
