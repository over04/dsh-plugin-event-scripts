[设计目录](../../EVENT-CTX-PLAN.md)

<a id="media"></a>
# 4. 图片、附件、文件引用和消息摘录

文件对象负责生成图片、文件副本或路径引用。`Message` 负责摘录自己的可见正文。`Content` 只保存有序的 `parts`，原件、附件和图片均从中筛选，不解析正文中的命令或引用。

```ts
interface MediaSource {
  as_image(): Promise<ImagePart>
  as_file(): Promise<FilePart>
}
interface MediaInfo { readonly name: string; readonly media_type: string; readonly size: number }
interface ImagePart extends MediaInfo { readonly kind: "image"; readonly width: number;
  readonly height: number; get_thumbnail(): Promise<ImagePart> }
interface FilePart extends MediaInfo { readonly kind: "file"; read_text(max_bytes: number): Promise<string> }
type Attachment = ImagePart | FilePart
interface Reference { readonly kind: "reference"; readonly target: "file" | "directory" | "session";
  readonly label: string; readonly text: string }
interface Quote { readonly kind: "quote"; readonly text: string; readonly message_id: Id<"message"> }
interface SourceFile extends MediaSource { readonly path: string; readonly reference: Reference
  read_text(max_bytes: number): Promise<string> }
interface Directory {
  readonly path: string; readonly reference: Reference
  get_file(path: string): Promise<SourceFile>
  get_directory(path: string): Promise<Directory>
}

async function review(event: Incoming, ctx: Context<"input.beforeSubmit">) {
  if (event.text !== "compare") return event
  const session = ctx.get_session()
  const { submission, hook } = ctx.get_run()
  const { root } = hook.workspace
  const [before, after, spec, entry, folder] = await Promise.all([
    session.cwd.get_file("shots/before.png"), session.cwd.get_file("shots/after.webp"),
    root.get_file("需求说明.pdf"),
    session.cwd.get_file("src/main.ts"), session.cwd.get_directory("src/pages"),
  ])
  submission.send(new Content(
    "基准：", await before.as_image(), "修订：", await after.as_image(),
    "需求：", await spec.as_file(), "入口：", entry.reference, "目录：", folder.reference,
  ))
  return null
}

async function cite(ctx: Context<"input.beforeSubmit">, source: Id<"session">, id: Id<"message">) {
  const session = ctx.get_session()
  const { submission } = ctx.get_run()
  const other = await session.catalog.get(source)
  const message = await session.messages.get(id)
  if (!other?.reference || !message) throw new Error("引用来源不可用。")
  submission.send(new Content(other.reference, message.quote({ start: 0, end: 24 })))
  return null
}
```

- **纯媒体。** `submission.send(image)`、`submission.send(file)` 分别发送单张图片和普通文件。`submission.send(new Content(image, file, "说明"))` 为一条混合消息。`submission.content.get_attachments()` 直接复用当前输入的附件。
- **来源。** `session.cwd` 和 `run.hook.workspace.root` 分别是会话工作目录和脚本工作区根目录，均为 `Directory`。`SourceFile`、上传对象、交付物和内存数据源均实现 `MediaSource`。历史消息通过 `message.content.get_attachments()` 复用已受理内容。
- **资源管理。** 字节、Base64、上传凭证和授权 HTTPS 地址分别由 `ctx.get_run().media` 创建受限数据源。外部导入默认关闭；每次重定向均校验域名、地址、大小与时限。拒绝越界路径、无效凭证和跨会话附件。
- **图像与文件。** 图片校验真实类型、尺寸、像素、字节总量及模型能力。支持 PNG、JPEG、WebP、GIF。模型不支持时返回 `MODEL_NO_IMAGE`。普通文件受理后保存只读副本。上传凭证仅绑定一次；执行结束时释放未使用的临时资源。
- **引用。** `entry.reference` 表示 `@src/main.ts`，`folder.reference` 表示 `@src/pages/`。路径中的空格由原生格式化器处理。文件和目录引用限会话授权的路径，不复制文件。`quote` 使用左闭右开的 UTF-16 区间，禁止拆分代理对。邮箱及正文中的 `@` 保持原文。
- **跨会话。** `SessionSummary.reference` 仅在具有独立引用权限时存在。禁止自引用和目标切换。每条最多 3 个不同会话，按宿主更低上限收紧。快照内容不继续展开引用。

`event.text` 是兼容旧版的序列化正文，`parts` 是有序内容。两者不自动拼接。原有 `input.enter` 仅有文本、模式和附件数；原件来源缺失时拒绝依赖结构化内容的转换，保留原稿。
