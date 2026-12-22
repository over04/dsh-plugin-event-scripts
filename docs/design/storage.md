[设计目录](../../EVENT-CTX-PLAN.md)

<a id="edits"></a>
# 6. 草稿、状态与缓存

`Draft` 是窗口内某一版本的只读快照。只有 `EditableDraft` 才能创建 `DraftEdit`。编辑副本保存基准版本，属性赋值只修改副本；`save()` 是唯一远程提交点。

```ts
interface Draft {
  readonly revision: Id<"draft_revision">; readonly mode: Mode
  readonly text: string; readonly content: Content; readonly selection: Range16
}
interface EditableDraft extends Draft { edit(): DraftEdit }
declare class DraftEdit {
  private constructor()
  readonly base: Draft
  mode: Mode
  replace(range: Range16, content: Content): void
  wrap_selection(left: string, right: string): void
  save(): Promise<Draft>
}

async function format_selection(_event: { revision: Id<"draft_revision"> }, ctx: Context<"draft.selectionChanged">) {
  const { draft } = ctx.get_client()
  if (draft.selection.start === draft.selection.end) return
  const edit = draft.edit()
  edit.wrap_selection("「", "」")
  edit.mode = "queue"
  return edit.save()
}
```

`replace` 以基准快照的区间表示插入、删除和替换。重叠区间、切开引用或未授权删除原件均被拒绝。`save` 同时核对窗口、会话、草稿 ID 和版本，一次原子提交全部修改，返回新快照。并发冲突返回 `STALE_REVISION`，确认丢失返回 `OUTCOME_UNKNOWN`。编辑对象提交一次即关闭。

### 相同存储行为，不同所有者

`session.state` 仅限本会话，`project.state` 限所属 DSH 项目，`run.hook.state` 由同一脚本绑定跨项目、跨会话共享。各对象分别拥有 `cache`。存储按配置档、脚本工作区、绑定、资源类型、资源 ID 及存储类型隔离，缺失键不向上查找。

```ts
type Json = null | boolean | number | string | readonly Json[] | { readonly [key: string]: Json }
type Version = Id<"version">
type Entry = Readonly<{ key: string; value: Json; version: Version }>
interface StoreView extends Collection<string, Entry, { prefix?: string }> { has(key: string): Promise<boolean> }
interface Store extends StoreView {
  set(key: string, value: Json, guard?: { if_version: Version | null }): Promise<Entry>
  delete(key: string, guard?: { if_version: Version }): Promise<boolean>
}
interface Cache extends StoreView {
  set(key: string, value: Json, options: { ttl_ms: number }): Promise<Entry>
  delete(key: string): Promise<boolean>
}
interface StorageOwner { readonly state: StoreView; readonly cache: StoreView }
type WithWrite<T extends StorageOwner> = T & { readonly state: Store; readonly cache: Cache }

async function set_language(ctx: Context<"input.beforeSubmit">, language: string) {
  const { state } = ctx.get_session()
  const entry = await state.get("language")
  return state.set("language", language, { if_version: entry?.version ?? null })
}
```

`get` 仅按键读取，缺失返回 `null`，存储的空值对应 `entry.value === null`。`set` 无条件替换；指定 `if_version` 后仅在版本相等时写入，`if_version: null` 仅在键不存在时创建。版本不复用。缓存读取不延长有效期。存储写入由宿主独立确认，不随消息撤销。
