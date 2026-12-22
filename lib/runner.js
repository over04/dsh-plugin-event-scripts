// 由 npm run build 从 TypeScript 生成。

var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: !0 });
};

// src/shared/path.ts
var validPart, editable, init_path = __esm({
  "src/shared/path.ts"() {
    "use strict";
    validPart = (part) => !!part && !part.startsWith(".") && part !== "node_modules" && !/[\\/:\x00-\x1f]/.test(part), editable = /\.(?:[cm]?[jt]s|tsx|jsx|json|md|txt|ya?ml|css)$/i;
  }
});

// src/host/workspace/files.ts
import { lstat, mkdir, readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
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
var maxBytes, init_files = __esm({
  "src/host/workspace/files.ts"() {
    "use strict";
    init_path();
    maxBytes = 1024 * 1024;
  }
});

// src/host/isolation/compiler.ts
var compiler_exports = {};
__export(compiler_exports, {
  compile: () => compile
});
import { existsSync, statSync } from "node:fs";
import { dirname, join as join2, relative, resolve } from "node:path";
function project(value) {
  return !!value && typeof value == "object" && "root" in value && typeof value.root == "string" && "hooks" in value && Array.isArray(value.hooks) && value.hooks.every((h) => !!h && typeof h == "object" && "id" in h && typeof h.id == "string" && "entry" in h && typeof h.entry == "string" && "event" in h && typeof h.event == "string" && /^\w+\.\w+$/.test(h.event));
}
async function compile(input) {
  if (!Array.isArray(input) || !input.every(project)) throw Error("无效的编译参数");
  let ts = (await import("typescript")).default, failures = [], verified = [];
  for (let { root, hooks } of input) {
    let entries = /* @__PURE__ */ new Map();
    for (let { id, entry } of hooks)
      try {
        let path = await resolveFile(await directory(root), entry);
        await readText(path), entries.set(id, path);
      } catch (error) {
        failures.push({ id, error: `${entry}：${error instanceof Error ? error.message : String(error)}` });
      }
    if (!entries.size) continue;
    let options = {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.NodeNext,
      noEmit: !0,
      skipLibCheck: !0,
      strict: !0,
      noImplicitAny: !1,
      allowImportingTsExtensions: !0,
      allowJs: !0,
      erasableSyntaxOnly: !0,
      verbatimModuleSyntax: !0,
      noUncheckedSideEffectImports: !0,
      types: [],
      lib: ["lib.es2022.d.ts"],
      paths: { "dsh-event-scripts": [join2(root, "dsh-event-scripts.d.ts")] }
    }, contract = join2(root, ".dsh-arguments.mts"), signatures = [...new Set(hooks.map((h) => h.event))].map((name) => `export type ${name.replace(".", "_")} = (...args: Parameters<import('dsh-event-scripts').Handler<'${name}'>>) => void`).join(`
`), host = ts.createCompilerHost(options), read = host.readFile;
    host.readFile = (path) => resolve(path) === contract ? signatures : read(path);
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
          if (dependency && !dependency.isDeclarationFile && spec.text.startsWith(".") && !(ts.isImportDeclaration(node) && node.importClause?.isTypeOnly) && !existsSync(resolve(dirname(source.fileName), spec.text))) return `${label}：找不到模块 ${spec.text}`;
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
      let seen = /* @__PURE__ */ new Set(), error = inspect(source, seen);
      if (error) {
        failures.push({ id, error });
        continue;
      }
      let module = checker.getSymbolAtLocation(source), handler = module && checker.getExportsOfModule(module).find((s) => s.name === "default"), actual = handler && checker.getTypeOfSymbolAtLocation(handler, source), expected = signaturesByName.get(hooks.find((h) => h.id === id).event.replace(".", "_"));
      if (!actual?.getCallSignatures().length)
        failures.push({ id, error: `${relative(root, path)}：入口必须 default 导出函数` });
      else if (expected && !checker.isTypeAssignableTo(actual, expected))
        failures.push({ id, error: `${relative(root, path)}：Hook 参数不匹配，应接收 ${checker.typeToString(expected, source, ts.TypeFormatFlags.InTypeAlias)}` });
      else {
        let paths = new Set([...seen].map((file) => file.fileName));
        for (let filename of ["dsh-event-scripts.d.ts", "package.json"]) paths.add(join2(root, filename));
        let files = [...paths].map((path2) => {
          let stat = statSync(path2, { throwIfNoEntry: !1 });
          return { path: path2, version: stat ? `${stat.size}:${stat.mtimeMs}:${stat.ctimeMs}` : "" };
        });
        verified.push({ id, files });
      }
    }
  }
  return { failures, verified };
}
var init_compiler = __esm({
  "src/host/isolation/compiler.ts"() {
    "use strict";
    init_files();
  }
});

// src/host/isolation/runner.ts
init_path();
import { parentPort, workerData } from "node:worker_threads";
import { stripTypeScriptTypes } from "node:module";
import { lstatSync, readFileSync } from "node:fs";
import { join as join3, posix } from "node:path";
var port = parentPort, api = "dsh-event-scripts";
function moduleName(base, name) {
  if (name === api) return api;
  if (!/^\.\.?\//.test(name)) throw Error("脚本仅可导入工作区内的相对模块：" + name);
  let path = posix.join(posix.dirname(base), name);
  if (!/\.m?ts$/.test(path) || path.endsWith(".d.ts") || !path.split("/").every(validPart)) throw Error("模块路径无效：" + name);
  return path;
}
function loadModule(root, path) {
  if (path === api) return "export const Content = globalThis.Content";
  let dir = root;
  for (let part of path.split("/").slice(0, -1))
    if (dir = join3(dir, part), !lstatSync(dir).isDirectory()) throw Error("模块目录无效");
  let file = join3(root, path), info = lstatSync(file);
  if (!info.isFile() || info.nlink !== 1 || info.size > 1048576) throw Error("仅允许 1 MiB 以内的常规脚本");
  return stripTypeScriptTypes(readFileSync(file, "utf8"));
}
async function run({ snapshot, event, entry }) {
  let { getQuickJS } = await import("quickjs-emscripten"), vm = (await getQuickJS()).newContext();
  vm.runtime.setMemoryLimit(64 * 1024 * 1024), vm.runtime.setMaxStackSize(512 * 1024), vm.runtime.setInterruptHandler(() => Date.now() > snapshot.deadline_ms), vm.runtime.setModuleLoader((name) => loadModule(snapshot.workspace.root, name), moduleName);
  let pending = /* @__PURE__ */ new Map(), count = 0, post = vm.newFunction("post", (arg) => {
    if (++count > 256) throw Error("脚本调用次数超限");
    let text = vm.getString(arg);
    if (text.length > 32e3) throw Error("日志过长");
    port.postMessage(JSON.parse(text));
  }), request = vm.newFunction("request", (arg) => {
    let body = vm.getString(arg);
    if (++count > 256 || body.length > 131072 || pending.size >= 16) throw Error("脚本调用超限");
    let task = vm.newPromise();
    return pending.set(count, task), port.postMessage({ kind: "rpc", seq: count, body }), task.handle.dup();
  });
  vm.setProp(vm.global, "__post", post), vm.setProp(vm.global, "__request", request), post.dispose(), request.dispose();
  let pump = () => vm.unwrapResult(vm.runtime.executePendingJobs());
  port.on("message", ({ seq, body }) => {
    let task = pending.get(seq);
    if (!task) return;
    pending.delete(seq);
    let result = vm.newString(body);
    task.resolve(result), result.dispose(), task.dispose(), pump();
  });
  try {
    let data = vm.newString(JSON.stringify({ event, snapshot }));
    vm.setProp(vm.global, "__input", data), data.dispose();
    let program = [
      "(() => {",
      `"use strict";
var SDK = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/sandbox/sdk.ts
  var sdk_exports = {};
  __export(sdk_exports, {
    Content: () => Content,
    invoke: () => invoke
  });

  // src/sandbox/domain/media.ts
  var enc = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  function base64(bytes) {
    if (bytes.length > 1024 * 1024) throw Error("MEDIA_TOO_LARGE");
    let result = "";
    for (let i = 0; i < bytes.length; i += 3) {
      const n = bytes[i] << 16 | (bytes[i + 1] ?? 0) << 8 | (bytes[i + 2] ?? 0);
      result += enc[n >>> 18] + enc[n >>> 12 & 63] + (i + 1 < bytes.length ? enc[n >>> 6 & 63] : "=") + (i + 2 < bytes.length ? enc[n & 63] : "=");
    }
    return result;
  }
  var Media = class {
    #inputs = /* @__PURE__ */ new WeakMap();
    lookup(part) {
      return this.#inputs.get(part);
    }
    bytes(name, media_type, data) {
      if (!(data instanceof Uint8Array)) throw Error("INVALID_BYTES");
      return this.base64(name, media_type, base64(data));
    }
    base64(name, media_type, data) {
      if (!name || name.length > 180 || /[\\/\\\\\\x00-\\x1f]/.test(name) || !data || data.length > 1398104 || data.length % 4 || !/^[A-Za-z0-9+/]+={0,2}$/.test(data)) throw Error("INVALID_MEDIA");
      const size = data.length / 4 * 3 - (data.endsWith("==") ? 2 : data.endsWith("=") ? 1 : 0);
      if (size > 1048576) throw Error("MEDIA_TOO_LARGE");
      return Object.freeze({
        as_image: async () => {
          if (!/^image\\/(png|jpeg|webp|gif)$/.test(media_type)) throw Error("INVALID_IMAGE_TYPE");
          const image = Object.freeze({ kind: "image", name, media_type, size, width: null, height: null });
          this.#inputs.set(image, { type: "image", name, mediaType: media_type, data });
          return image;
        },
        as_file: async () => {
          const file = Object.freeze({ kind: "file", name, size });
          this.#inputs.set(file, { type: "file", name, data });
          return file;
        }
      });
    }
  };
  function workingDirectory(root) {
    const entry = (target, input) => {
      const path = input.replace(/\\/$/, "");
      if (!path || path.length > 800 || path.split("/").some((x) => !x || x === "." || x === ".." || /[\\x00-\\x1f\\\\:"]/u.test(x))) throw Error("INVALID_REFERENCE");
      const name = path + (target === "directory" ? "/" : "");
      const text = /\\s/.test(name) ? '@"' + name + '"' : "@" + name;
      const reference = Object.freeze({ kind: "reference", target, path: name, text });
      return Object.freeze({ path: name, reference });
    };
    return Object.freeze({
      path: root,
      async get_file(path) {
        return entry("file", path);
      },
      async get_directory(path) {
        return entry("directory", path);
      }
    });
  }

  // src/sandbox/domain/values.ts
  var freeze = Object.freeze;
  function readonly(value) {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      freeze(value);
      for (const item of Object.values(value)) readonly(item);
    }
    return value;
  }
  function collection(data, key) {
    let index;
    return freeze({
      async get(k) {
        index ??= new Map(data.map((item) => [key(item), item]));
        return index.get(k) ?? null;
      },
      async *query() {
        yield* data;
      }
    });
  }
  function byteLength(text) {
    let n = 0;
    for (const c of text) {
      const cp = c.codePointAt(0);
      n += cp < 128 ? 1 : cp < 2048 ? 2 : cp < 65536 ? 3 : 4;
    }
    return n;
  }

  // src/sandbox/domain/content.ts
  var Content = class {
    parts;
    constructor(...parts) {
      this.parts = freeze([...parts]);
      freeze(this);
    }
    get_images() {
      return freeze(this.parts.filter((part) => typeof part !== "string" && part.kind === "image"));
    }
    get_files() {
      return freeze(this.parts.filter((part) => typeof part !== "string" && part.kind === "file"));
    }
    get_references() {
      return freeze(this.parts.filter((part) => typeof part !== "string" && part.kind === "reference"));
    }
    get_quotes() {
      return freeze(this.parts.filter((part) => typeof part !== "string" && part.kind === "quote"));
    }
    get_attachments() {
      return freeze(this.parts.filter((part) => typeof part !== "string" && (part.kind === "image" || part.kind === "file")));
    }
  };

  // src/sandbox/domain/session.ts
  function sessionOf({ snapshot: s, event }, owner) {
    const project = !s.project ? null : freeze({
      id: s.project.id,
      name: s.project.name,
      root: freeze({ path: s.project.path }),
      ...owner("project"),
      sessions: collection(s.project.members.map((id) => freeze({ id, project_id: s.project.id })), (item) => item.id)
    });
    const summary = project && freeze({ id: project.id, name: project.name });
    const definitions = s.commands.map((data) => {
      const command = freeze({ ...data, prepare(raw_input, attachments = []) {
        if (attachments.length && (!data.accepts_attachments || data.name === "goal" && /^\\s*(pause|resume|clear)(?:\\s|$)/.test(raw_input))) throw Error("ATTACHMENTS_NOT_ALLOWED");
        return freeze({ kind: "command", command, raw_input, attachments: freeze([...attachments]) });
      } });
      return command;
    });
    const commands = freeze({ ...collection(definitions, (d) => d.name), async parse(line) {
      const match = /^\\/([a-z][a-z0-9_-]*)(?=$|[\\t\\n\\r ])/.exec(line);
      const command = match && definitions.find((d) => d.name === match[1]);
      return command && match ? command.prepare(line.slice(match[0].length)) : null;
    } });
    const { history } = s;
    const turns = [];
    const messages = [];
    const session = {
      project,
      commands,
      cwd: s.cwd ? workingDirectory(s.cwd) : null,
      id: String(event.sessionId),
      selected_model: s.model,
      usage: history.usage,
      context: freeze({ limit_tokens: history.limit }),
      ...owner("session"),
      turns: collection(turns, (t) => t.number),
      messages: collection(messages, (m) => m.id)
    };
    for (const t of history.turns) {
      const steps = [];
      const turn = { number: t.number, session, usage: t.usage, steps: collection(steps, (step) => step.number) };
      for (const item of t.steps) {
        const attempts = [];
        const step = { number: item.number, turn, usage: item.usage, locked_model: item.model, attempts: collection(attempts, (a) => a.id) };
        for (const a of item.attempts) attempts.push(freeze({ ...a, step }));
        if (event.turn === t.number && event.step === item.number) {
          const attempt = attempts.find((a) => a.id === event.attemptId);
          if (attempt) Object.assign(step, { attempt });
          Object.assign(turn, { step });
        }
        steps.push(freeze(step));
      }
      turns.push(freeze(turn));
      if (event.turn === t.number) Object.assign(session, { turn });
    }
    for (const m of history.messages) {
      const message = freeze({
        ...m,
        session,
        content: new Content(m.text),
        quote({ start, end } = { start: 0, end: m.text.length }) {
          const splits = (i) => /[\\uD800-\\uDBFF]/.test(m.text.charAt(i - 1)) && /[\\uDC00-\\uDFFF]/.test(m.text.charAt(i));
          if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end < start || end > m.text.length || splits(start) || splits(end)) throw Error("INVALID_RANGE");
          return freeze({ kind: "quote", message_id: m.id, text: m.text.slice(start, end) });
        }
      });
      messages.push(message);
      if (s.type === "prompt.afterSend" && event.messageId === m.id) Object.assign(session, { message });
    }
    return { session, project, summary };
  }

  // src/sandbox/domain/settings.ts
  function settingsOf(providers) {
    const entries = providers.map((p) => ({ ...p, models: p.models.map((model) => ({
      ...model,
      estimate_tokens(text) {
        return Math.ceil(byteLength(text) / 4);
      }
    })) }));
    const get_provider = (id) => entries.find((p) => p.id === id) ?? null;
    return readonly({
      providers: entries,
      get_provider,
      get_models: () => freeze(entries.flatMap((p) => p.models)),
      get_model: ({ provider_id, model_id }) => get_provider(provider_id)?.models.find((m) => m.model_id === model_id) ?? null
    });
  }

  // src/sandbox/domain/submission.ts
  function submissionFor(session, content, canSend, media) {
    const originals = content.get_attachments();
    const messages = [];
    const plan = { mode: "queue", original_policy: "first", dispatch_policy: "enqueue", messages };
    let bytes = 0;
    const unlocked = () => {
      if (messages.length) throw Error("OPTIONS_LOCKED");
    };
    const missing = () => originals.some((_, i) => !messages.some((parts) => parts.includes(i)));
    const submission = freeze({
      session,
      content,
      get intents() {
        return freeze(messages.map((_, index) => freeze({ index, kind: "message" })));
      },
      get mode() {
        return plan.mode;
      },
      set mode(value) {
        unlocked();
        plan.mode = value;
      },
      get original_policy() {
        return plan.original_policy;
      },
      set original_policy(value) {
        unlocked();
        plan.original_policy = value;
      },
      get dispatch_policy() {
        return plan.dispatch_policy;
      },
      set dispatch_policy(value) {
        unlocked();
        plan.dispatch_policy = value;
      },
      send(body) {
        if (!canSend) throw Error("DELIVERY_UNAVAILABLE");
        if (messages.length >= 8 || plan.mode === "steer" && (messages.length || plan.dispatch_policy !== "enqueue")) throw Error("INVALID_DELIVERY");
        const parts = (body instanceof Content ? body.parts : [body]).map((p) => {
          if (typeof p === "string") return p;
          if (p.kind === "quote" || p.kind === "reference") return p.text;
          const encoded = media.lookup(p);
          if (encoded) return encoded;
          const index = originals.indexOf(p);
          if (index < 0) throw Error("UNBOUND_ATTACHMENT");
          return index;
        });
        if (!parts.some((p) => typeof p !== "string" || p.trim())) throw Error("EMPTY_INPUT");
        const size = byteLength(parts.filter((p) => typeof p === "string").join(""));
        if (bytes + size > 65536) throw Error("DELIVERY_TOO_LARGE");
        bytes += size;
        return freeze({ kind: "message", index: messages.push(parts) - 1 });
      },
      discard() {
        messages.length = 0;
        bytes = 0;
      },
      async preview() {
        return { message_count: messages.length, bytes, errors: plan.original_policy === "manual" && missing() ? ["UNASSIGNED_PART"] : [] };
      }
    });
    return { submission, plan };
  }

  // src/sandbox/resources.ts
  function resources(s, transport) {
    const request = async (op, args) => {
      const reply = JSON.parse(await transport.request(JSON.stringify({ op, ...args })));
      if (reply.error) throw Error(reply.error);
      return readonly(reply.result);
    };
    const owner = (owner2) => {
      const store = (kind) => {
        const read = {
          get: (key) => request("get", { owner: owner2, kind, key }),
          has: async (key) => await read.get(key) !== null
        };
        if (!s.writable) return freeze(read);
        return freeze({
          ...read,
          set: (key, value, options) => request("set", { owner: owner2, kind, key, value, options }),
          delete: (key, options) => request("delete", { owner: owner2, kind, key, options })
        });
      };
      return { state: store("state"), cache: store("cache") };
    };
    function workspace(data) {
      const root = freeze({
        path: data.root,
        list: () => request("list", { id: data.id }),
        async get_file(path) {
          const text = await request("read", { id: data.id, path });
          return freeze({ path, async read_text() {
            return text;
          } });
        }
      });
      return freeze({ ...data, root, hooks: collection(data.hooks, (h) => h.id) });
    }
    const ws = workspace(s.workspace);
    const target = s.target?.id === ws.id ? ws : s.target && workspace(s.target);
    const hook = freeze({ ...s.hook, workspace: ws, ...owner("hook") });
    const logAt = (level) => (text) => transport.post(JSON.stringify({ kind: "log", level, text: String(text).slice(0, 4096) }));
    const log = freeze({ info: logAt("info"), warn: logAt("warn"), error: logAt("error") });
    const client = freeze({ notify(text, { level = "info", hold_ms } = {}) {
      transport.post(JSON.stringify({ kind: "notify", text: String(text).trim().slice(0, 500), level, holdMs: hold_ms }));
    } });
    return { owner, hook, target, client, log };
  }

  // src/sandbox/sdk.ts
  async function invoke(input, transport, load) {
    const { snapshot: s, event } = input;
    const settings = settingsOf(s.providers);
    readonly(s);
    const { owner, hook, target, client, log } = resources(s, transport);
    const { session, project, summary } = sessionOf(input, owner);
    freeze(session);
    const factory = new Media();
    const media = freeze({ bytes: factory.bytes.bind(factory), base64: factory.base64.bind(factory) });
    const { submission, plan } = submissionFor(session, new Content(...s.parts), s.canSend, factory);
    const run = freeze({ id: s.id, root_id: s.root_id, deadline_ms: s.deadline_ms, hook, log, ...s.writable ? { submission, media } : {} });
    const ctx = freeze({
      get_settings: () => settings,
      get_run: () => run,
      ...target ? { get_workspace: () => target } : s.type.startsWith("project.") ? { get_project: () => s.type === "project.closed" ? summary : project } : { get_session: () => session },
      ...s.type.startsWith("input.") ? { get_client: () => client } : {}
    });
    const { default: handler } = await load();
    if (typeof handler !== "function") throw Error("入口必须 default 导出函数");
    let value;
    try {
      value = await handler(s.writable ? event : readonly(event), ctx);
    } catch (error) {
      return JSON.stringify({ kind: "exception", text: String(error instanceof Error ? error.message : error).slice(0, 4096) });
    }
    return JSON.stringify({ kind: "result", value: s.writable ? value : void 0, plan: value === null && plan.messages.length ? plan : void 0 });
  }
  return __toCommonJS(sdk_exports);
})();
`,
      "globalThis.Content = SDK.Content;",
      "const data=JSON.parse(__input), transport={post:__post,request:__request};",
      "delete globalThis.__input; delete globalThis.__request; delete globalThis.__post;",
      "return SDK.invoke(data,transport, () => import(" + JSON.stringify("./" + entry) + "))",
      "})()"
    ].join(`
`), promise = vm.unwrapResult(vm.evalCode(program, "bootstrap.js", { type: "global" }));
    try {
      let result = vm.resolvePromise(promise);
      pump();
      let value = vm.unwrapResult(await result), body = vm.getString(value);
      if (value.dispose(), body.length > 8 * 1024 * 1024) throw Error("返回内容过大");
      port.postMessage(JSON.parse(body));
    } finally {
      promise.dispose();
    }
  } finally {
    port.removeAllListeners("message");
    for (let task of pending.values()) task.dispose();
    vm.dispose();
  }
}
if ("compile" in workerData) {
  let { compile: compile2 } = await Promise.resolve().then(() => (init_compiler(), compiler_exports));
  port.postMessage(await compile2(workerData.compile));
} else await run(workerData);
