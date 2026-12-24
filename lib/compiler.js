// 由 npm run build 从 TypeScript 生成。


// src/host/isolation/compiler.ts
import { realpath } from "node:fs/promises";
import { createRequire } from "node:module";
import { parentPort, workerData } from "node:worker_threads";
import { dirname, isAbsolute, join as join2, relative, resolve, sep } from "node:path";
import { build } from "esbuild";

// src/host/workspace/files.ts
import { lstat, mkdir, readFile, readdir, rename, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";

// src/shared/path.ts
var validPart = (part) => !!part && !part.startsWith(".") && part !== "node_modules" && !/[\\/:\x00-\x1f]/.test(part);
var editable = /\.(?:[cm]?[jt]s|tsx|jsx|json|md|txt|ya?ml|css)$/i;

// src/host/workspace/files.ts
var maxBytes = 1024 * 1024;
async function directory(path, create = !1) {
  if (create && await mkdir(path, { recursive: !0, mode: 448 }), !(await lstat(path)).isDirectory()) throw Error("工作区目录无效，不支持符号链接");
  return path;
}
async function resolveFile(root, path, creating = !1) {
  let parts = path.split("/");
  if (!editable.test(path) || !parts.every(validPart)) throw Error("无效的工作区路径");
  let dir = root;
  for (let name of parts.slice(0, -1)) dir = await directory(join(dir, name), creating);
  let absolute = join(dir, parts[parts.length - 1]);
  if (!creating) {
    let info = await lstat(absolute);
    if (!info.isFile() || info.nlink !== 1 || info.size > maxBytes) throw Error("仅支持 1 MB 以内的常规文本文件");
  }
  return absolute;
}
async function readText(absolute) {
  return new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 }).decode(await readFile(absolute));
}

// src/host/isolation/compiler.ts
function project(value) {
  return !!value && typeof value == "object" && "root" in value && typeof value.root == "string" && "hooks" in value && Array.isArray(value.hooks) && value.hooks.every((h) => !!h && typeof h == "object" && "id" in h && typeof h.id == "string" && "entry" in h && typeof h.entry == "string" && "event" in h && typeof h.event == "string" && /^\w+\.\w+$/.test(h.event));
}
async function bundle(root, entry) {
  let base = await realpath(root), file = (await build({
    absWorkingDir: root,
    entryPoints: [entry],
    bundle: !0,
    write: !1,
    platform: "node",
    target: "node24",
    format: "esm",
    charset: "utf8",
    logLevel: "silent",
    tsconfigRaw: { compilerOptions: { verbatimModuleSyntax: !0 } },
    banner: { js: "import { createRequire as __requireForNode } from 'node:module'; const require = __requireForNode(process.execPath);" },
    plugins: [{ name: "project", setup(api) {
      api.onResolve({ filter: /^dsh-event-scripts$/ }, () => ({ path: "sdk", namespace: "sdk" })), api.onLoad({ filter: /.*/, namespace: "sdk" }, () => ({ contents: "export const Content = globalThis.__dshContent" })), api.onLoad({ filter: /.*/, namespace: "file" }, async ({ path }) => {
        let rel = relative(base, await realpath(path));
        if (isAbsolute(rel) || rel === ".." || rel.startsWith(".." + sep)) throw Error("依赖越出脚本项目：" + rel);
      });
    } }]
  })).outputFiles[0];
  if (file.contents.length > 8 * 1024 * 1024) throw Error("入口及依赖打包后不能超过 8 MiB");
  return file.text;
}
async function compile(input) {
  if (!project(input)) throw Error("无效的编译参数");
  let ts = (await import("typescript")).default, failures = [], verified = [], { root, hooks } = input, entries = /* @__PURE__ */ new Map(), types = join2(root, ".dsh-sdk.d.mts"), nodeTypes = dirname(dirname(createRequire(import.meta.url).resolve("@types/node/package.json")));
  if (JSON.parse(await readText(await resolveFile(root, "package.json"))).type !== "module") throw Error("项目缺少标准 npm 配置");
  for (let { id, entry } of hooks)
    try {
      let path = await resolveFile(await directory(root), entry);
      await readText(path), entries.set(id, path);
    } catch (error) {
      failures.push({ id, error: `${entry}：${error instanceof Error ? error.message : String(error)}` });
    }
  if (!entries.size) return { failures, verified };
  let options = {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.NodeNext,
    noEmit: !0,
    skipLibCheck: !0,
    strict: !0,
    noImplicitAny: !1,
    allowImportingTsExtensions: !0,
    allowJs: !0,
    verbatimModuleSyntax: !0,
    noUncheckedSideEffectImports: !0,
    resolveJsonModule: !0,
    types: ["node"],
    typeRoots: [nodeTypes],
    lib: ["lib.es2022.d.ts"],
    paths: { "dsh-event-scripts": [types] }
  }, contract = join2(root, ".dsh-arguments.mts"), signatures = [...new Set(hooks.map((h) => h.event))].map((name) => `export type ${name.replace(".", "_")} = (...args: Parameters<import('dsh-event-scripts').Handler<'${name}'>>) => void`).join(`
`), host = ts.createCompilerHost(options), { readFile: read, fileExists } = host;
  host.fileExists = (path) => resolve(path) === types || fileExists(path), host.readFile = (path) => resolve(path) === contract ? signatures : resolve(path) === types ? `/** 事件脚本。导入运行值仅支持 Content，其他声明使用 import type。 */
/** 模型以服务方标识和模型标识联合定位。 */
export interface ModelRef { readonly provider_id:string; readonly model_id:string }
/** 模型目录条目；未公布的模态或上下文容量为 null。 */
export interface Model extends ModelRef {
  readonly name:string; readonly modalities:readonly string[] | null; readonly context_limit:number | null
  /** 对文本作本地估算，不是服务方结算值。 */
  estimate_tokens(text:string):number
}
/** 当前服务方可用的模型。 */
export interface Provider { readonly id:string; readonly name:string; readonly models:readonly Model[] }
/** 本次执行的只读模型目录快照。 */
export interface Settings {
  readonly providers:readonly Provider[]
  /** 按服务方标识查询。 */
  get_provider(id:string):Provider | null
  /** 汇总全部服务方的模型。 */
  get_models():readonly Model[]
  /** 使用联合标识查找；找不到返回 null。 */
  get_model(ref:ModelRef):Model | null
}
/** 缓存命中率采用互斥的输入、缓存读、缓存写分桶，不包含模型输出。 */
export type CacheUsage = {readonly kind:'known'; readonly rate:number; readonly prompt_tokens:number} |
  {readonly kind:'unknown'; readonly reason:'missing'|'empty'|'inconsistent'}
/** 未上报的计数为 null，不能当作零。汇总按 token 加权，而非计算百分比平均数。 */
export interface Usage {
  /** 未命中缓存的普通输入，不含缓存读写。 */
  readonly input_tokens:number | null
  /** 输出令牌数，包括推理。 */
  readonly output_tokens:number | null
  /** 模型报告的输入与输出合计。 */
  readonly total_tokens:number | null
  /** 从缓存读取的输入。 */
  readonly cached_input_tokens:number | null
  /** 新写入缓存的输入。 */
  readonly cache_write_tokens:number | null
  /** 输出中的推理令牌，不能再计入总量。 */
  readonly reasoning_tokens:number | null
  /** 至少一项基本计数（输入、输出、合计）或一次尝试缺失。 */
  readonly partial:boolean
  /** kind 为 known 时 rate 在 0～1 之间；缺报或分母为零时为 unknown。 */
  readonly cache:CacheUsage
}

/** 事件时刻的只读集合。使用 for await (const item of collection.query()) 迭代。 */
export interface Collection<Key,T> {
  /** 按标识或编号查找，找不到返回 null。 */
  get(key:Key):Promise<T | null>
  /** 按快照顺序遍历全部记录。 */
  query():AsyncIterable<T>
}
/** 私有存储接受的可序列化值。 */
export type Json = null | boolean | number | string | readonly Json[] | {readonly [key:string]:Json}
/** 版本号可用于条件写入。 */
export interface Entry {readonly key:string; readonly value:Json; readonly version:string}
/** 旧绑定私有存储的只读视图，资源相同的不同绑定仍互相隔离。 */
export interface StoreView { get(key:string):Promise<Entry | null>; has(key:string):Promise<boolean> }
/** 持久状态。if_version 为 null 时仅允许首次创建，版本不符则拒绝写入。 */
export interface Store extends StoreView {
  set(key:string,value:Json,guard?:{if_version:string | null}):Promise<Entry>
  delete(key:string,guard?:{if_version:string}):Promise<boolean>
}
/** 内存临时缓存。ttl_ms 为 1～86400000 毫秒，重启后清空。 */
export interface Cache extends StoreView {
  set(key:string,value:Json,options:{ttl_ms:number}):Promise<Entry>
  delete(key:string):Promise<boolean>
}
/** state 与 cache 由当前绑定分区，和 get_vars() 共享变量分开存储。 */
export interface StorageOwner {readonly state:StoreView; readonly cache:StoreView}
/** 允许修改旧绑定私有存储的资源视图。 */
export type Writable<T> = T & {readonly state:Store; readonly cache:Cache}

export type Mode = 'queue' | 'steer'
/** 事件载荷。Handler 自动补充 type、timestamp 和归属会话的 sessionId。 */
export interface EventData {
  /** 返回 null 完成，返回 {kind:"error",text} 拒绝并取消暂存投递。 */
  'command.invoked': { commandId:string; name:string; rawInput:string; text:string; attachmentCount:number }
  /** 原生命令开始。只读，返回值忽略。 */
  'command.started': { commandId:string; name:string }
  /** 原生命令完成。只读，返回值忽略。 */
  'command.finished': { commandId:string; status:string; durationMs:number }
  /** 原生命令失败。只读，返回值忽略。 */
  'command.failed': { commandId:string; errorCode:string; message:string }
  /** 项目打开。只读，返回值忽略。 */
  'project.opened': { projectId:string; name:string }
  /** 关闭后只有项目摘要，无目录与成员查询。 */
  'project.closed': { projectId:string }
  /** 项目改名。只读，返回值忽略。 */
  'project.renamed': { projectId:string; name:string }
  /** 会话加入项目。只读，返回值忽略。 */
  'project.sessionAdded': { projectId:string; sessionId:string }
  /** 会话移出项目。只读，返回值忽略。 */
  'project.sessionRemoved': { projectId:string; sessionId:string }
  /** 用户输入回车。返回事件放行，null 拦截。 */
  'input.enter': { text:string; mode:Mode; attachmentCount:number }
  /** 点击发送。只读，返回值忽略。 */
  'input.sendClicked': { text:string; mode:Mode; attachmentCount:number }
  /** 回车与点击共用的提交前入口；返回原事件放行，null 拦截。 */
  'input.beforeSubmit': { text:string; mode:Mode; attachmentCount:number; source:'enter'|'button'; submissionId:string }
  /** 提示词发送前。返回事件放行，null 拦截。 */
  'prompt.beforeSend': { messageId:string; turn:number; step:number; text:string }
  /** 模型响应流首次开始时触发，每条已发送用户消息一次。 */
  'prompt.afterSend': { messageId:string; turn:number; step:number; text:string }
  /** 消息入队。只读，返回值忽略。 */
  'inbox.inserted': { messageId:string; queue:Mode; position:number }
  /** 消息出队。只读，返回值忽略。 */
  'inbox.claimed': { messageId:string; turn:number }
  /** 移除排队消息。只读，返回值忽略。 */
  'inbox.discarded': { messageId:string }
  /** 代理创建。只读，返回值忽略。 */
  'agent.created': { agentId:string; source:string }
  /** 代理释放。只读，返回值忽略。 */
  'agent.disposed': { agentId:string }
  /** 代理状态变化。只读，返回值忽略。 */
  'agent.statusChanged': { agentId:string; status:string }
  /** 轮次准备结束。只读，返回值忽略。 */
  'agent.turnStopping': { turn:number }
  /** 代理错误。只读，返回值忽略。 */
  'agent.error': { turn:number; step:number; message:string }
  /** 轮次开始。只读，返回值忽略。 */
  'turn.started': { turn:number }
  /** 轮次正常结束。只读，返回值忽略。 */
  'turn.completed': { turn:number; reason:string; stepCount:number }
  /** 轮次已取消。只读，返回值忽略。 */
  'turn.cancelled': { turn:number; reason:string; stepCount:number }
  /** 轮次被阻止。只读，返回值忽略。 */
  'turn.blocked': { turn:number; reason:string; stepCount:number }
  /** 轮次失败。只读，返回值忽略。 */
  'turn.failed': { turn:number; reason:string; stepCount:number }
  /** 轮次达到令牌上限。只读，返回值忽略。 */
  'turn.limitReached': { turn:number; reason:string; stepCount:number }
  /** 轮次中断。只读，返回值忽略。 */
  'turn.interrupted': { turn:number; reason:string; stepCount:number }
  /** 步骤提案。只读，返回值忽略。 */
  'step.proposed': { turn:number; step:number; messageIds:readonly string[] }
  /** 步骤开始。只读，返回值忽略。 */
  'step.started': { turn:number; step:number }
  /** 步骤结束。只读，返回值忽略。 */
  'step.ended': { turn:number; step:number; durationMs:number }
  /** 用户消息写入。只读，返回值忽略。 */
  'message.userCommitted': { messageId:string; text:string; attachmentIds:readonly string[] }
  /** 助手消息写入。只读，返回值忽略。 */
  'message.assistantCommitted': { turn:number; step:number; messageId:string; text:string; interrupted:boolean }
  /** 工具消息写入。只读，返回值忽略。 */
  'message.toolCommitted': { turn:number; step:number; messageId:string; callId:string; isError:boolean }
  /** 系统消息更新。只读，返回值忽略。 */
  'message.systemChanged': { turn:number; step:number; messageId:string }
  /** 开发者消息更新。只读，返回值忽略。 */
  'message.developerChanged': { turn:number; step:number; messageId:string }
  /** 模型尝试写入。只读，返回值忽略。 */
  'assistant.attemptRecorded': { turn:number; step:number; seq:number }
  /** 助手文本完成。只读，返回值忽略。 */
  'assistant.textCompleted': { turn:number; step:number; messageId:string; text:string }
  /** 助手输出中断。只读，返回值忽略。 */
  'assistant.interrupted': { turn:number; step:number; messageId:string; text:string }
  /** 工具调用已生成。只读，返回值忽略。 */
  'assistant.toolCallsReady': { turn:number; step:number; messageId:string; callIds:readonly string[]; names:readonly string[] }
  /** 首次输出文本。只读，返回值忽略。 */
  'assistant.firstText': { turn:number; step:number; attemptId:string; delta:string }
  /** 模型请求工具。只读，返回值忽略。 */
  'tool.requested': { turn:number; step:number; callId:string; name:string }
  /** 工具调用结算。只读，返回值忽略。 */
  'tool.settled': { turn:number; step:number; callId:string; isError:boolean }
  /** 本步工具调用完成。只读，返回值忽略。 */
  'tool.groupEnded': { turn:number; step:number; callIds:readonly string[]; failedIds:readonly string[] }
  /** 请求头更新。只读，返回值忽略。 */
  'request.headerChanged': { turn:number; step:number; reason:string; startsSeries:boolean }
  /** 请求路由更新。只读，返回值忽略。 */
  'request.contextChanged': { turn:number; step:number; provider:string; model:string; contextLimit?:number }
  /** 模型容量变化。只读，返回值忽略。 */
  'model.capacityChanged': { oldLimit:number; newLimit:number }
  /** 步骤结束且有用量时触发，合计本步全部尝试；可立即通知来源会话。 */
  'usage.stepRecorded': { turn:number; step:number; usage:Usage }
  /** 轮次结束时汇总各步。只关联轮次，不假设存在最后一步。 */
  'usage.turnSummed': { turn:number; usage:Usage; partial:boolean }
  /** 模型流开始。只读，返回值忽略。 */
  'stream.started': { turn:number; step:number; attemptId:string }
  /** 模型流内容块开始。只读，返回值忽略。 */
  'stream.blockOpened': { turn:number; step:number; attemptId:string; index:number; blockType:string }
  /** 模型流内容块结束。只读，返回值忽略。 */
  'stream.blockClosed': { turn:number; step:number; attemptId:string; index:number; blockType:string }
  /** 模型流文本增量。只读，返回值忽略。 */
  'stream.textDelta': { turn:number; step:number; attemptId:string; index:number; seq:number; delta:string }
  /** 模型流工具参数增量。只读，返回值忽略。 */
  'stream.toolArgsDelta': { turn:number; step:number; attemptId:string; index:number; callId:string; bytes:number }
  /** 当前尝试的用量快照，后续可能更新；不要累加各次流更新。 */
  'stream.usage': { turn:number; step:number; attemptId:string; usage:Usage }
  /** 模型流输出结束。只读，返回值忽略。 */
  'stream.finish': { turn:number; step:number; attemptId:string; reason:string }
  /** 模型流持久化完成。只读，返回值忽略。 */
  'stream.committed': { turn:number; step:number; attemptId:string; eventType:string; seq:number }
  /** 模型流放弃写入。只读，返回值忽略。 */
  'stream.abandoned': { turn:number; step:number; attemptId:string }
  /** 脚本工作区创建。只读，返回值忽略。 */
  'workspace.created': { workspaceId:string; name:string }
  /** 脚本工作区改名。只读，返回值忽略。 */
  'workspace.renamed': { workspaceId:string; name:string; previous:string }
  /** 脚本工作区开启。只读，返回值忽略。 */
  'workspace.enabled': { workspaceId:string; name:string }
  /** 脚本工作区关闭。只读，返回值忽略。 */
  'workspace.disabled': { workspaceId:string; name:string }
  /** 脚本绑定。只读，返回值忽略。 */
  'hook.bound': { workspaceId:string; hookId:string; eventType:string; entry:string }
  /** 脚本解绑。只读，返回值忽略。 */
  'hook.unbound': { workspaceId:string; hookId:string; eventType:string; entry:string }
  /** 脚本启用。只读，返回值忽略。 */
  'hook.manuallyEnabled': { workspaceId:string; hookId:string; eventType:string; entry:string }
  /** 脚本停用。只读，返回值忽略。 */
  'hook.manuallyDisabled': { workspaceId:string; hookId:string; eventType:string; entry:string }
  /** 保存脚本文件。只读，返回值忽略。 */
  'editor.saved': { workspaceId:string; path:string; revision:string; previousRevision:string }
}
export type EventName = keyof EventData
/** 运行时与构建时共同使用的事件元数据。 */
type EventCatalog = {
  'command.invoked': {scope:'session'; depth:'base'; action:'command'; message:false}
  'command.started': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'command.finished': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'command.failed': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'project.opened': {scope:'project'; depth:'base'; action:'observe'; message:false}
  'project.closed': {scope:'closed'; depth:'base'; action:'observe'; message:false}
  'project.renamed': {scope:'project'; depth:'base'; action:'observe'; message:false}
  'project.sessionAdded': {scope:'member'; depth:'base'; action:'observe'; message:false}
  'project.sessionRemoved': {scope:'member'; depth:'base'; action:'observe'; message:false}
  'input.enter': {scope:'session'; depth:'base'; action:'edit'; message:false}
  'input.sendClicked': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'input.beforeSubmit': {scope:'session'; depth:'base'; action:'edit'; message:false}
  'prompt.beforeSend': {scope:'session'; depth:'step'; action:'edit'; message:true}
  'prompt.afterSend': {scope:'session'; depth:'step'; action:'observe'; message:true}
  'inbox.inserted': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'inbox.claimed': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'inbox.discarded': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'agent.created': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'agent.disposed': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'agent.statusChanged': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'agent.turnStopping': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'agent.error': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'turn.started': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'turn.completed': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'turn.cancelled': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'turn.blocked': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'turn.failed': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'turn.limitReached': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'turn.interrupted': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'step.proposed': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'step.started': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'step.ended': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'message.userCommitted': {scope:'session'; depth:'base'; action:'observe'; message:true}
  'message.assistantCommitted': {scope:'session'; depth:'step'; action:'observe'; message:true}
  'message.toolCommitted': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'message.systemChanged': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'message.developerChanged': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'assistant.attemptRecorded': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'assistant.textCompleted': {scope:'session'; depth:'step'; action:'observe'; message:true}
  'assistant.interrupted': {scope:'session'; depth:'step'; action:'observe'; message:true}
  'assistant.toolCallsReady': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'assistant.firstText': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'tool.requested': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'tool.settled': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'tool.groupEnded': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'request.headerChanged': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'request.contextChanged': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'model.capacityChanged': {scope:'session'; depth:'base'; action:'observe'; message:false}
  'usage.stepRecorded': {scope:'session'; depth:'step'; action:'observe'; message:false}
  'usage.turnSummed': {scope:'session'; depth:'turn'; action:'observe'; message:false}
  'stream.started': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.blockOpened': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.blockClosed': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.textDelta': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.toolArgsDelta': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.usage': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.finish': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.committed': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'stream.abandoned': {scope:'session'; depth:'attempt'; action:'observe'; message:false}
  'workspace.created': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'workspace.renamed': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'workspace.enabled': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'workspace.disabled': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'hook.bound': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'hook.unbound': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'hook.manuallyEnabled': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'hook.manuallyDisabled': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
  'editor.saved': {scope:'workspace'; depth:'base'; action:'observe'; message:false}
}
export type EventsMatching<P> = { [K in EventName]: EventCatalog[K] extends P ? K : never }[EventName]
/** 可以改写、返回事件或用 null 拦截的事件。 */
export type Editable = EventsMatching<{action:'edit'}>

/** 文件或目录引用，不包含文件正文。 */
export interface Reference {readonly kind:'reference'; readonly target:'file'|'directory'; readonly path:string; readonly text:string}
/** 工作目录中的路径及可提交引用。 */
export interface PathReference {readonly path:string; readonly reference:Reference}
/** 会话工作目录；与脚本工作区目录不同。 */
export interface WorkingDirectory {
  readonly path:string
  get_file(path:string):Promise<PathReference>
  get_directory(path:string):Promise<PathReference>
}
/** 按本次投递需要转换为图片或文件部件。 */
export interface MediaSource {
  as_image():Promise<ImagePart>
  as_file():Promise<FilePart>
}
/** 从字节或 Base64 数据创建本次调用的媒体源。 */
export interface MediaFactory {
  bytes(name:string,media_type:string,data:Uint8Array):MediaSource
  base64(name:string,media_type:string,data:string):MediaSource
}

/** 消息文本引用，保留来源 ID。 */
export interface Quote { readonly kind:'quote'; readonly text:string; readonly message_id:string }
/** 图片元数据；宽高未知时为 null。 */
export interface ImagePart {readonly kind:'image'; readonly name:string; readonly media_type:string; readonly size:number; readonly width:number | null; readonly height:number | null}
/** 文件元数据，size 以字节计。 */
export interface FilePart {readonly kind:'file'; readonly name:string; readonly size:number}
/** 已准入的图片或文件部件。 */
export type Attachment = ImagePart | FilePart
/** 消息中单个有序部件。 */
export type Part = string | Attachment | Quote | Reference
/** 按传入顺序组合文本、附件、引用。各 get_* 方法返回对应部件。 */
export declare class Content {
  readonly parts:readonly Part[]
  constructor(...parts:Part[])
  get_images():readonly ImagePart[]
  get_files():readonly FilePart[]
  get_quotes():readonly Quote[]
  get_references():readonly Reference[]
  get_attachments():readonly Attachment[]
}

/** 只读脚本目录，路径相对于工作区根目录。 */
export interface Directory {
  readonly path:string
  /** 列出目录中的文件与子目录。 */
  list():Promise<readonly {path:string; directory:boolean}[]>
  /** 读取工作区内的文本文件，目标必须是允许访问的常规文件。 */
  get_file(path:string):Promise<SourceFile>
}
/** 调用 read_text() 获取文件的 UTF-8 内容快照。 */
export interface SourceFile {
  readonly path:string; read_text():Promise<string>
}
/** 绑定元数据。enabled 表示绑定开关，与工作区总开关独立。 */
export interface HookSummary {readonly id:string; readonly name:string; readonly entry:string; readonly event:EventName; readonly enabled:boolean}
/** 脚本工作区。root 用于读取源文件，hooks 按绑定 ID 查询。 */
export interface ScriptWorkspace {
  readonly id:string; readonly name:string; readonly enabled:boolean
  readonly root:Directory; readonly hooks:Collection<string,HookSummary>
}
/** 当前绑定及其私有状态；跨绑定共享请使用 ctx.get_vars()。 */
export interface Hook extends HookSummary, StorageOwner { readonly workspace:ScriptWorkspace }
/** 一次独立的脚本调用。root_id 用于关联同一来源，deadline_ms 是绝对截止时间。 */
export interface HookRun {
  readonly id:string; readonly root_id:string; readonly deadline_ms:number; readonly hook:Hook
  /** 只写调试日志，不弹窗或改变 Hook 开关。 */
  readonly log:Readonly<Record<'info'|'warn'|'error',(text:string)=>void>>
}
/** 通知目标由宿主根据事件来源确定。 */
export interface Client {
  /** 向在线界面弹出即时提示。文本最多 500 字符；hold_ms 为 500～10000 毫秒。离线不补发。 */
  notify(message:string, options?:{level?:'info'|'success'|'warning'|'error'; hold_ms?:number}):void
}
/** 项目关闭后保留的标识与名称。 */
export interface ProjectSummary { readonly id:string; readonly name:string }
/** 仍可访问的项目及成员目录。 */
export interface Project extends ProjectSummary, StorageOwner {
  readonly root:{readonly path:string}
  readonly sessions:Collection<string,SessionSummary>
}
/** 项目中的会话标识，不会激活会话。 */
export interface SessionSummary {readonly id:string; readonly project_id:string}

/** 可用命令的本地描述，prepare 只构造调用数据，不执行命令。 */
export interface Command {
  readonly name:string; readonly description:string; readonly accepts_attachments:boolean
  prepare(raw_input:string,attachments?:readonly Attachment[]):CommandCall
}
/** 准备好的命令及参数和附件。 */
export interface CommandCall {
  readonly kind:'command'; readonly command:Command; readonly raw_input:string; readonly attachments:readonly Attachment[]
}
/** parse 解析已注册命令；不认识的命令返回 null。 */
export interface CommandCatalog extends Collection<string,Command> { parse(line:string):Promise<CommandCall | null> }
/** 会话视图使用 kind 区分独立会话与项目会话。 */
interface SessionBase extends StorageOwner {
  readonly cwd:WorkingDirectory | null
  readonly commands:CommandCatalog
  readonly id:string; readonly selected_model:ModelRef | null; readonly usage:Usage
  readonly context:{readonly limit_tokens:number | null}
  readonly turns:Collection<number,Turn>; readonly messages:Collection<string,Message>
}
/** 通过 kind === "project" 收窄后可直接访问所属项目。 */
export interface ProjectSession extends SessionBase { readonly kind:'project'; readonly project:Project }
/** 未加入任何项目的独立会话。 */
export interface StandaloneSession extends SessionBase { readonly kind:'standalone'; readonly project?:never }
/** 触发会话；历史由当前步骤可见的宿主记录构造。 */
export type Session = ProjectSession | StandaloneSession
/** 一个用户轮次可能包含多个工具续步。 */
export interface Turn {
  readonly number:number; readonly session:Session; readonly usage:Usage; readonly steps:Collection<number,Step>
}
/** 一个步骤的用量汇总其所有请求尝试（含重试）。 */
export interface Step {
  readonly number:number; readonly turn:Turn; readonly usage:Usage; readonly locked_model:ModelRef | null
  readonly attempts:Collection<string,Attempt>
}
/** 模型的一次请求尝试。尚未上报时 usage 为 null。 */
export interface Attempt {readonly id:string; readonly step:Step; readonly usage:Usage | null}
/** 消息文本与部件快照，不可直接修改历史消息。 */
export interface Message {
  readonly id:string; readonly session:Session; readonly role:'user'|'assistant'|'tool'; readonly seq:number
  readonly text:string; readonly content:Content
  /** 按 UTF-16 下标截取引用，结束下标不包含在内。 */
  quote(range?:{start:number; end:number}):Quote
}

/** 已暂存的投递意图索引。 */
export interface Pending {readonly index:number; readonly kind:'message'}
/** 本次发送计划，send 仅暂存，处理函数返回 null 后宿主才执行。 */
export interface Submission {
  readonly session:Session; readonly content:Content; readonly intents:readonly Pending[]
  mode:Mode; original_policy:'first' | 'each' | 'manual'; dispatch_policy:'enqueue' | 'after_success'
  /** 按当前策略暂存消息；不会立即唤醒会话。 */
  send(content:Part | Content):Pending
  /** 丢弃已暂存的发送意图。 */
  discard():void
  /** 预览暂存数量、字节数和校验结果。 */
  preview():Promise<{readonly message_count:number; readonly bytes:number; readonly errors:readonly string[]}>
}

/** 按命名空间共享变量。用 satisfies VariableSchema 保留键名；空数组要注明元素类型。 */
export interface VariableSchema {
  /** 同一命名空间应共用一份声明。不同用途请使用不同名称。 */
  readonly namespace:string
  /** 按会话隔离，跨绑定、跨脚本工作区共享。 */
  readonly session?:VariableDefaults
  /** 仅执行脚本所在工作区的所有绑定共享。 */
  readonly workspace?:VariableDefaults
  /** 当前 DSH 配置下跨会话和脚本工作区共享，重启保留。 */
  readonly global?:VariableDefaults
}
type VariableScalar = string | number | boolean
type VariableDefaults = Readonly<Record<string, VariableScalar | readonly VariableScalar[]>>
type WideScalar<T> = T extends number ? number : T extends boolean ? boolean : string
type VariableType<T> = T extends readonly (infer V)[] ? readonly WideScalar<V>[] : WideScalar<T>

/** 每个操作由宿主串行处理。读取返回快照，未写入时使用声明的默认值。 */
export interface Variable<T> {
  /** 读取最新值。 */
  get():Promise<T>
  /** 持久保存新值。 */
  set(value:T):Promise<void>
  /** 删除已保存值，后续读取使用默认值。 */
  reset():Promise<void>
  /** 是否有已保存值（与是否等于默认值无关）。 */
  exists():Promise<boolean>
  /** 当前值等于 expected 才原子替换；返回是否替换。 */
  compare_and_set(expected:T, next:T):Promise<boolean>
}
export interface NumberVariable extends Variable<number> {
  /** 原子加，默认加一，返回新值。 */
  increment(amount?:number):Promise<number>
  /** 原子减，默认减一，返回新值。 */
  decrement(amount?:number):Promise<number>
  /** 仅当新值更大才写入，适合按轮次去重。 */
  set_if_greater(value:number):Promise<boolean>
}
export interface BooleanVariable extends Variable<boolean> {
  /** 反转并返回新值。 */
  toggle():Promise<boolean>
}
export interface ArrayVariable<T> extends Variable<readonly T[]> {
  /** 原子追加，返回新长度。 */
  push(value:T):Promise<number>
  /** 保存空数组。与 reset 不同，不会恢复为初始数组。 */
  clear():Promise<void>
}
type VariableHandle<T> = [T] extends [number] ? NumberVariable : [T] extends [boolean] ? BooleanVariable :
  [T] extends [readonly (infer V)[]] ? ArrayVariable<V> : Variable<T>
/** 只包含声明过且本事件有权使用的作用域。 */
export type Variables<D extends VariableSchema, HasSession extends boolean> = {
  readonly [S in keyof D as S extends 'workspace' | 'global' | (HasSession extends true ? 'session' : never) ? S : never]: {
    readonly [K in keyof D[S]]: VariableHandle<VariableType<D[S][K]>>
  }
}

type SessionEvent = EventsMatching<{scope:'session'}>
type MemberEvent = EventsMatching<{scope:'member'}>
type WriteEvent = EventsMatching<{action:'edit'|'command'}>
type InputEvent = Extract<EventName, \`input.\${string}\`>
type AtTurn = EventsMatching<{depth:'turn'|'step'|'attempt'}>
type AtStep = EventsMatching<{depth:'step'|'attempt'}>
type AtAttempt = EventsMatching<{depth:'attempt'}>
type AtMessage = EventsMatching<{message:true}>

/** 绑定事件的载荷。timestamp 为毫秒时间戳，轮次和步骤从 1 开始。 */
export type EventOf<K extends EventName> = K extends EventName ? Readonly<{type:K; timestamp:number} & EventData[K]> &
  (K extends SessionEvent ? {readonly sessionId:string} : {}) &
  (K extends Editable ? {text:string} & (K extends InputEvent ? {mode:Mode} : {}) : {}) : never
export type ScriptEvent = EventOf<EventName>
/** 默认导出异步处理器。观察事件无返回值，编辑事件返回事件或 null，命令返回 null 或错误。 */
export type Handler<K extends EventName> = (event:EventOf<K>, ctx:Context<K>) =>
  K extends Editable ? Promise<EventOf<K> | null> :
  K extends 'command.invoked' ? Promise<null | {kind:'error'; text:string}> : Promise<void>

type CurrentStep<K> = Step & (K extends AtAttempt ? {readonly attempt:Attempt} : {})
type CurrentTurn<K> = Turn & (K extends AtStep ? {readonly step:CurrentStep<K>} : {})
type EventSession<K> = (K extends WriteEvent ? Writable<Session> & {readonly project?:Writable<Project>} : Session) &
  (K extends AtTurn ? {readonly turn:CurrentTurn<K>} : {}) &
  (K extends AtMessage ? {readonly message:Message} : {})
type SubmissionRun = HookRun & {readonly hook:Writable<Hook>; readonly submission:Submission; readonly media:MediaFactory}

/** 公共能力与事件修改权无关。可用的方法总是返回确定的资源。 */
export interface BaseContext<R extends HookRun = HookRun, HasSession extends boolean = false> {
  /** 获取本次调用的服务方、模型和容量快照。 */
  get_settings():Settings
  /** 获取执行标识、绑定、截止时间及调试日志。 */
  get_run():R
  /** 脚本所在工作区，区别于工作区事件的被操作目标。 */
  get_script_workspace():ScriptWorkspace
  /** 会话事件通知来源会话；项目及工作区事件向当前在线界面发送全局通知。 */
  get_client():Client
  /** 绑定共享变量。只有会话事件及项目成员事件可用 session 变量。
   * @example
   * const schema = {namespace:'monitor',session:{last:0},global:{limit:0.9}} satisfies VariableSchema
   * const vars = ctx.get_vars(schema)
   * if (await vars.session.last.set_if_greater(event.turn)) ctx.get_client().notify('本轮首次提醒')
   */
  get_vars<D extends VariableSchema>(schema:D):Variables<D,HasSession>
}
export interface SessionAccess<S extends Session = Session> {
  /** 触发事件的会话，含历史、累计用量、命令及当前事件关联资源。 */
  get_session():S
}
export interface TurnAccess<T extends Turn = Turn> {
  /** 触发轮次，与 get_session().turn 是同一个对象。 */
  get_turn():T
}
export interface StepAccess<S extends Step = Step> {
  /** 触发步骤，并非历史中的最后一步。 */
  get_step():S
}
export interface AttemptAccess {
  /** 触发本次流事件的请求尝试。 */
  get_attempt():Attempt
}
export interface MessageAccess {
  /** 触发消息的快照，未写入历史的草稿 seq 为 0。 */
  get_message():Message
}
export interface SubmissionAccess {
  /** 暂存替换投递；返回 null 时才采纳。 */
  get_submission():Submission
  /** 创建本次投递可用的媒体源。 */
  get_media():MediaFactory
}
export interface ProjectAccess<P extends ProjectSummary = Project> {
  /** 关联项目；project.closed 仅有标识和名称。 */
  get_project():P
}
export interface MemberAccess {
  /** 项目成员变化仅保证关联会话的标识，不打开该会话。 */
  get_session_ref():{readonly id:string}
}
export interface WorkspaceAccess {
  /** 事件目标工作区，可以不同于执行脚本所在工作区。 */
  get_workspace():ScriptWorkspace
}

export type SessionContext<K extends SessionEvent> = BaseContext<K extends WriteEvent ? SubmissionRun : HookRun,true> &
  SessionAccess<EventSession<K>> & (K extends AtTurn ? TurnAccess<CurrentTurn<K>> : {}) &
  (K extends AtStep ? StepAccess<CurrentStep<K>> : {}) & (K extends AtAttempt ? AttemptAccess : {}) &
  (K extends AtMessage ? MessageAccess : {}) & (K extends WriteEvent ? SubmissionAccess : {})
type ContextFor<K extends EventName> = K extends SessionEvent ? SessionContext<K> :
  K extends MemberEvent ? BaseContext<HookRun,true> & ProjectAccess & MemberAccess :
  K extends EventsMatching<{scope:'closed'}> ? BaseContext & ProjectAccess<ProjectSummary> :
  K extends EventsMatching<{scope:'project'}> ? BaseContext & ProjectAccess : BaseContext & WorkspaceAccess
/** 按事件名索引的能力组合。未关联的资源不会出现在补全中。 */
export type ContextMap = { [K in EventName]: ContextFor<K> }
export type Context<K extends EventName> = ContextMap[K]
` : read(path);
  let program = ts.createProgram([...entries.values(), contract], options, host), checker = program.getTypeChecker(), args = program.getSourceFile(contract), signaturesByName = /* @__PURE__ */ new Map();
  if (args) for (let node of args.statements)
    ts.isTypeAliasDeclaration(node) && signaturesByName.set(node.name.text, checker.getTypeAtLocation(node));
  let inspect = (source, seen) => {
    if (seen.has(source) || source.isDeclarationFile || program.isSourceFileFromExternalLibrary(source)) return;
    seen.add(source);
    let diagnostic = program.getSyntacticDiagnostics(source)[0] ?? program.getSemanticDiagnostics(source)[0], label = relative(root, source.fileName);
    if (diagnostic) {
      let pos = source.getLineAndCharacterOfPosition(diagnostic.start ?? 0);
      return `${label}:${pos.line + 1}:${pos.character + 1} · ${ts.flattenDiagnosticMessageText(diagnostic.messageText, " ")}`;
    }
    let visit = (node) => {
      let spec = ts.isImportDeclaration(node) || ts.isExportDeclaration(node) ? node.moduleSpecifier : ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword ? node.arguments[0] : void 0;
      if (spec && ts.isStringLiteral(spec)) {
        let dependency = checker.getSymbolAtLocation(spec)?.declarations?.find(ts.isSourceFile);
        if (dependency) return inspect(dependency, seen);
      }
      return ts.forEachChild(node, visit);
    };
    return ts.forEachChild(source, visit);
  };
  for (let [id, path] of entries) {
    let source = program.getSourceFile(path);
    if (!source) {
      failures.push({ id, error: `无法读取 ${relative(root, path)}` });
      continue;
    }
    let error = inspect(source, /* @__PURE__ */ new Set());
    if (error) {
      failures.push({ id, error });
      continue;
    }
    let module = checker.getSymbolAtLocation(source), handler = module && checker.getExportsOfModule(module).find((s) => s.name === "default"), actual = handler && checker.getTypeOfSymbolAtLocation(handler, source), expected = signaturesByName.get(hooks.find((h) => h.id === id).event.replace(".", "_"));
    if (!actual?.getCallSignatures().length)
      failures.push({ id, error: `${relative(root, path)}：入口必须 default 导出函数` });
    else if (!expected)
      failures.push({ id, error: "无法解析 SDK 签名：" + relative(root, path) });
    else if (!checker.isTypeAssignableTo(actual, expected))
      failures.push({ id, error: `${relative(root, path)}：Hook 参数不匹配，应接收 ${checker.typeToString(expected, source, ts.TypeFormatFlags.InTypeAlias)}` });
    else
      try {
        verified.push({ id, code: await bundle(root, path) });
      } catch (error2) {
        failures.push({ id, error: `${relative(root, path)}：${error2 instanceof Error ? error2.message : String(error2)}` });
      }
  }
  return { failures, verified };
}
parentPort.postMessage(await compile(workerData));
