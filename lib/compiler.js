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
  host.fileExists = (path) => resolve(path) === types || fileExists(path), host.readFile = (path) => resolve(path) === contract ? signatures : resolve(path) === types ? `export interface ModelRef { readonly provider_id:string; readonly model_id:string }
export interface Model extends ModelRef {
  readonly name:string; readonly modalities:readonly string[] | null; readonly context_limit:number | null
  estimate_tokens(text:string):number
}
export interface Provider { readonly id:string; readonly name:string; readonly models:readonly Model[] }
export interface Settings {
  readonly providers:readonly Provider[]
  get_provider(id:string):Provider | null
  get_models():readonly Model[]
  get_model(ref:ModelRef):Model | null
}
export interface Usage {
  readonly input_tokens:number | null; readonly output_tokens:number | null; readonly total_tokens:number | null
  readonly cached_input_tokens:number | null; readonly cache_write_tokens:number | null
  readonly reasoning_tokens:number | null; readonly partial:boolean
}

export interface Collection<Key,T> {
  get(key:Key):Promise<T | null>
  query():AsyncIterable<T>
}
export type Json = null | boolean | number | string | readonly Json[] | {readonly [key:string]:Json}
export interface Entry {readonly key:string; readonly value:Json; readonly version:string}
export interface StoreView { get(key:string):Promise<Entry | null>; has(key:string):Promise<boolean> }
export interface Store extends StoreView {
  set(key:string,value:Json,guard?:{if_version:string | null}):Promise<Entry>
  delete(key:string,guard?:{if_version:string}):Promise<boolean>
}
export interface Cache extends StoreView {
  set(key:string,value:Json,options:{ttl_ms:number}):Promise<Entry>
  delete(key:string):Promise<boolean>
}
export interface StorageOwner {readonly state:StoreView; readonly cache:StoreView}
export type Writable<T> = T & {readonly state:Store; readonly cache:Cache}

export type Mode = 'queue' | 'steer'
export interface EventData {
  'command.invoked': { commandId:string; name:string; rawInput:string; text:string; attachmentCount:number }
  'command.started': { commandId:string; name:string }
  'command.finished': { commandId:string; status:string; durationMs:number }
  'command.failed': { commandId:string; errorCode:string; message:string }
  'project.opened': { projectId:string; name:string }
  'project.closed': { projectId:string }
  'project.renamed': { projectId:string; name:string }
  'project.sessionAdded': { projectId:string; sessionId:string }
  'project.sessionRemoved': { projectId:string; sessionId:string }
  'input.enter': { text:string; mode:Mode; attachmentCount:number }
  'input.sendClicked': { text:string; mode:Mode; attachmentCount:number }
  'input.beforeSubmit': { text:string; mode:Mode; attachmentCount:number; source:'enter'|'button'; submissionId:string }
  'prompt.beforeSend': { messageId:string; turn:number; step:number; text:string }
  'prompt.afterSend': { messageId:string; turn:number; step:number; text:string }
  'inbox.inserted': { messageId:string; queue:Mode; position:number }
  'inbox.claimed': { messageId:string; turn:number }
  'inbox.discarded': { messageId:string }
  'agent.created': { agentId:string; source:string }
  'agent.disposed': { agentId:string }
  'agent.statusChanged': { agentId:string; status:string }
  'agent.turnStopping': { turn:number }
  'agent.error': { turn:number; step:number; message:string }
  'turn.started': { turn:number }
  'turn.completed': { turn:number; reason:string; stepCount:number }
  'turn.cancelled': { turn:number; reason:string; stepCount:number }
  'turn.blocked': { turn:number; reason:string; stepCount:number }
  'turn.failed': { turn:number; reason:string; stepCount:number }
  'turn.limitReached': { turn:number; reason:string; stepCount:number }
  'turn.interrupted': { turn:number; reason:string; stepCount:number }
  'step.proposed': { turn:number; step:number; messageIds:readonly string[] }
  'step.started': { turn:number; step:number }
  'step.ended': { turn:number; step:number; durationMs:number }
  'message.userCommitted': { messageId:string; text:string; attachmentIds:readonly string[] }
  'message.assistantCommitted': { turn:number; step:number; messageId:string; text:string; interrupted:boolean }
  'message.toolCommitted': { turn:number; step:number; messageId:string; callId:string; isError:boolean }
  'message.systemChanged': { turn:number; step:number; messageId:string }
  'message.developerChanged': { turn:number; step:number; messageId:string }
  'assistant.attemptRecorded': { turn:number; step:number; seq:number }
  'assistant.textCompleted': { turn:number; step:number; messageId:string; text:string }
  'assistant.interrupted': { turn:number; step:number; messageId:string; text:string }
  'assistant.toolCallsReady': { turn:number; step:number; messageId:string; callIds:readonly string[]; names:readonly string[] }
  'assistant.firstText': { turn:number; step:number; attemptId:string; delta:string }
  'tool.requested': { turn:number; step:number; callId:string; name:string }
  'tool.settled': { turn:number; step:number; callId:string; isError:boolean }
  'tool.groupEnded': { turn:number; step:number; callIds:readonly string[]; failedIds:readonly string[] }
  'request.headerChanged': { turn:number; step:number; reason:string; startsSeries:boolean }
  'request.contextChanged': { turn:number; step:number; provider:string; model:string; contextLimit?:number }
  'model.capacityChanged': { oldLimit:number; newLimit:number }
  'usage.stepRecorded': { turn:number; step:number; usage:Usage }
  'usage.turnSummed': { turn:number; usage:Usage; partial:boolean }
  'stream.started': { turn:number; step:number; attemptId:string }
  'stream.blockOpened': { turn:number; step:number; attemptId:string; index:number; blockType:string }
  'stream.blockClosed': { turn:number; step:number; attemptId:string; index:number; blockType:string }
  'stream.textDelta': { turn:number; step:number; attemptId:string; index:number; seq:number; delta:string }
  'stream.toolArgsDelta': { turn:number; step:number; attemptId:string; index:number; callId:string; bytes:number }
  'stream.usage': { turn:number; step:number; attemptId:string; usage:Usage }
  'stream.finish': { turn:number; step:number; attemptId:string; reason:string }
  'stream.committed': { turn:number; step:number; attemptId:string; eventType:string; seq:number }
  'stream.abandoned': { turn:number; step:number; attemptId:string }
  'workspace.created': { workspaceId:string; name:string }
  'workspace.renamed': { workspaceId:string; name:string; previous:string }
  'workspace.enabled': { workspaceId:string; name:string }
  'workspace.disabled': { workspaceId:string; name:string }
  'hook.bound': { workspaceId:string; hookId:string; eventType:string; entry:string }
  'hook.unbound': { workspaceId:string; hookId:string; eventType:string; entry:string }
  'hook.manuallyEnabled': { workspaceId:string; hookId:string; eventType:string; entry:string }
  'hook.manuallyDisabled': { workspaceId:string; hookId:string; eventType:string; entry:string }
  'editor.saved': { workspaceId:string; path:string; revision:string; previousRevision:string }
}
export type EventName = keyof EventData
export type Editable = 'input.enter' | 'input.beforeSubmit' | 'prompt.beforeSend'

export interface Reference {readonly kind:'reference'; readonly target:'file'|'directory'; readonly path:string; readonly text:string}
export interface PathReference {readonly path:string; readonly reference:Reference}
export interface WorkingDirectory {
  readonly path:string
  get_file(path:string):Promise<PathReference>
  get_directory(path:string):Promise<PathReference>
}
export interface MediaSource {
  as_image():Promise<ImagePart>
  as_file():Promise<FilePart>
}
export interface MediaFactory {
  bytes(name:string,media_type:string,data:Uint8Array):MediaSource
  base64(name:string,media_type:string,data:string):MediaSource
}

export interface Quote { readonly kind:'quote'; readonly text:string; readonly message_id:string }
export interface ImagePart {readonly kind:'image'; readonly name:string; readonly media_type:string; readonly size:number; readonly width:number | null; readonly height:number | null}
export interface FilePart {readonly kind:'file'; readonly name:string; readonly size:number}
export type Attachment = ImagePart | FilePart
export type Part = string | Attachment | Quote | Reference
export declare class Content {
  readonly parts:readonly Part[]
  constructor(...parts:Part[])
  get_images():readonly ImagePart[]
  get_files():readonly FilePart[]
  get_quotes():readonly Quote[]
  get_references():readonly Reference[]
  get_attachments():readonly Attachment[]
}

export interface Directory {
  readonly path:string
  list():Promise<readonly {path:string; directory:boolean}[]>
  get_file(path:string):Promise<SourceFile>
}
export interface SourceFile {
  readonly path:string; read_text():Promise<string>
}
export interface HookSummary {readonly id:string; readonly name:string; readonly entry:string; readonly event:EventName; readonly enabled:boolean}
export interface ScriptWorkspace {
  readonly id:string; readonly name:string; readonly enabled:boolean
  readonly root:Directory; readonly hooks:Collection<string,HookSummary>
}
export interface Hook extends HookSummary, StorageOwner { readonly workspace:ScriptWorkspace }
export interface HookRun {
  readonly id:string; readonly root_id:string; readonly deadline_ms:number; readonly hook:Hook
  readonly log:Readonly<Record<'info'|'warn'|'error',(text:string)=>void>>
}
export interface Client {
  notify(message:string, options?:{level?:'info'|'success'|'warning'|'error'; hold_ms?:number}):void
}
export interface ProjectSummary { readonly id:string; readonly name:string }
export interface Project extends ProjectSummary, StorageOwner {
  readonly root:{readonly path:string}
  readonly sessions:Collection<string,SessionSummary>
}
export interface SessionSummary {readonly id:string; readonly project_id:string}

export interface Command {
  readonly name:string; readonly description:string; readonly accepts_attachments:boolean
  prepare(raw_input:string,attachments?:readonly Attachment[]):CommandCall
}
export interface CommandCall {
  readonly kind:'command'; readonly command:Command; readonly raw_input:string; readonly attachments:readonly Attachment[]
}
export interface CommandCatalog extends Collection<string,Command> { parse(line:string):Promise<CommandCall | null> }
export interface Session extends StorageOwner {
  readonly cwd:WorkingDirectory | null
  readonly project:Project | null; readonly commands:CommandCatalog
  readonly id:string; readonly selected_model:ModelRef | null; readonly usage:Usage
  readonly context:{readonly limit_tokens:number | null}
  readonly turns:Collection<number,Turn>; readonly messages:Collection<string,Message>
}
export interface Turn {
  readonly number:number; readonly session:Session; readonly usage:Usage; readonly steps:Collection<number,Step>
}
export interface Step {
  readonly number:number; readonly turn:Turn; readonly usage:Usage; readonly locked_model:ModelRef | null
  readonly attempts:Collection<string,Attempt>
}
export interface Attempt {readonly id:string; readonly step:Step; readonly usage:Usage | null}
export interface Message {
  readonly id:string; readonly session:Session; readonly role:'user'|'assistant'|'tool'; readonly seq:number
  readonly text:string; readonly content:Content
  quote(range?:{start:number; end:number}):Quote
}

export interface Pending {readonly index:number; readonly kind:'message'}
export interface Submission {
  readonly session:Session; readonly content:Content; readonly intents:readonly Pending[]
  mode:Mode; original_policy:'first' | 'each' | 'manual'; dispatch_policy:'enqueue' | 'after_success'
  send(content:Part | Content):Pending
  discard():void
  preview():Promise<{readonly message_count:number; readonly bytes:number; readonly errors:readonly string[]}>
}

type WorkspaceEvent = Extract<EventName, \`workspace.\${string}\` | \`hook.\${string}\` | 'editor.saved'>
type ProjectEvent = Extract<EventName, \`project.\${string}\`>
type WriteEvent = Editable | 'command.invoked'
type InputEvent = Extract<EventName, \`input.\${string}\`>
export type EventOf<K extends EventName> = K extends EventName ? Readonly<{type:K; timestamp:number} & EventData[K]> &
  (K extends WorkspaceEvent | ProjectEvent ? {} : {readonly sessionId:string}) &
  (K extends Editable ? {text:string} & (K extends InputEvent ? {mode:Mode} : {}) : {}) : never
export type ScriptEvent = EventOf<EventName>
export type Handler<K extends EventName> = (event:EventOf<K>, ctx:Context<K>) =>
  K extends Editable ? Promise<EventOf<K> | null> :
  K extends 'command.invoked' ? Promise<null | {kind:'error'; text:string}> : Promise<void>

type AtStep<K> = Step & (K extends {attemptId:string} ? {readonly attempt:Attempt} : {})
type AtTurn<K> = Turn & (K extends {step:number} ? {readonly step:AtStep<K>} : {})
type EventSession<K extends EventName> = (K extends WriteEvent ? Writable<Session> & {readonly project:Writable<Project>|null} : Session) &
  (EventData[K] extends {turn:number} ? {readonly turn:AtTurn<EventData[K]>} : {}) &
  (K extends 'prompt.afterSend' ? {readonly message:Message} : {})
export type Context<K extends EventName> = {
  get_settings():Settings
  get_run():HookRun & (K extends WriteEvent ? {readonly hook:Writable<Hook>; readonly submission:Submission; readonly media:MediaFactory} : {})
} & (K extends WorkspaceEvent ? {get_workspace():ScriptWorkspace} :
    K extends ProjectEvent ? {get_project():K extends 'project.closed'?ProjectSummary:Project} : {get_session():EventSession<K>}) &
  (K extends InputEvent ? {get_client():Client} : {})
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
