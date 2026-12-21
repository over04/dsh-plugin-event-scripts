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

// src/host/files.ts
import { lstat, mkdir, readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
async function directory(path, create = !1) {
  if (create && await mkdir(path, { recursive: !0, mode: 448 }), !(await lstat(path)).isDirectory()) throw Error("工作区目录无效，不支持符号链接");
  return path;
}
async function listFiles(root) {
  let result = [], visit = async (dir, prefix) => {
    let items = await readdir(dir, { withFileTypes: !0 });
    items.sort((a, b) => Number(b.isDirectory()) - Number(a.isDirectory()) || a.name.localeCompare(b.name));
    for (let item of items) {
      if (!validPart(item.name) || item.isSymbolicLink()) continue;
      let path = prefix + item.name;
      if (result.length >= 3e3) throw Error("项目文件过多，最多显示 3000 个条目");
      item.isDirectory() ? (result.push({ path, directory: !0 }), await visit(await directory(join(dir, item.name)), path + "/")) : item.isFile() && editable.test(path) && result.push({ path, directory: !1 });
    }
  };
  return await visit(root, ""), result;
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
  "src/host/files.ts"() {
    "use strict";
    init_path();
    maxBytes = 1024 * 1024;
  }
});

// src/host/compiler.ts
var compiler_exports = {};
__export(compiler_exports, {
  compile: () => compile
});
import { existsSync, statSync } from "node:fs";
import { dirname, join as join2, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
function project(value) {
  return !!value && typeof value == "object" && "root" in value && typeof value.root == "string" && "hooks" in value && Array.isArray(value.hooks) && value.hooks.every((h) => !!h && typeof h == "object" && "id" in h && typeof h.id == "string" && "entry" in h && typeof h.entry == "string" && "handler" in h && typeof h.handler == "string" && /^\w+$/.test(h.handler));
}
async function compile(input) {
  if (!Array.isArray(input) || !input.every(project)) throw Error("无效的编译参数");
  let ts = (await import("typescript")).default, typeRoot = dirname(dirname(fileURLToPath(import.meta.resolve("@types/node/package.json")))), failures = [], verified = [];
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
      types: ["node"],
      typeRoots: [typeRoot],
      paths: { "dsh-event-scripts": [join2(root, "dsh-event-scripts.d.ts")] }
    }, contract = join2(root, ".dsh-arguments.mts"), signatures = [...new Set(hooks.map((h) => h.handler))].map((name) => `export type ${name} = (...args: Parameters<import('dsh-event-scripts').${name}>) => void`).join(`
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
      let module = checker.getSymbolAtLocation(source), handler = module && checker.getExportsOfModule(module).find((s) => s.name === "default"), actual = handler && checker.getTypeOfSymbolAtLocation(handler, source), expected = signaturesByName.get(hooks.find((h) => h.id === id).handler);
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
  "src/host/compiler.ts"() {
    "use strict";
    init_files();
  }
});

// src/host/runner.ts
init_files();
import { parentPort, workerData } from "node:worker_threads";
import { pathToFileURL } from "node:url";
function named(value) {
  return !!value && typeof value == "object" && "id" in value && typeof value.id == "string" && "name" in value && typeof value.name == "string";
}
async function run(data2) {
  if (!data2 || typeof data2 != "object" || !("path" in data2) || typeof data2.path != "string" || !("workspace" in data2) || !named(data2.workspace) || !("root" in data2.workspace) || typeof data2.workspace.root != "string" || !("hook" in data2) || !named(data2.hook) || !("entry" in data2.hook) || typeof data2.hook.entry != "string" || !("event" in data2) || !data2.event || typeof data2.event != "object" || !("type" in data2.event)) throw Error("无效的脚本参数");
  let { path, event } = data2, { id, name, root } = data2.workspace, notify = (level) => (message, holdMs) => {
    let text = String(message).trim().slice(0, 500);
    text && parentPort?.postMessage({
      kind: "notify",
      level,
      text,
      holdMs: holdMs !== void 0 && Number.isFinite(holdMs) ? Math.max(500, Math.min(1e4, holdMs)) : void 0
    });
  }, log = (level) => (message) => {
    parentPort?.postMessage({ kind: "log", level, text: String(message).slice(0, 4096) });
  }, ctx = {
    ui: { notify: { info: notify("info"), success: notify("success"), warning: notify("warning"), error: notify("error") } },
    log: { info: log("info"), warn: log("warn"), error: log("error") },
    hook: { id: data2.hook.id, name: data2.hook.name, entry: data2.hook.entry },
    workspace: { id, name, root, files: {
      list: async () => listFiles(await directory(root)),
      readText: async (relative2) => readText(await resolveFile(await directory(root), relative2))
    } }
  }, { default: handler } = await import(pathToFileURL(path).href);
  if (typeof handler != "function") throw Error("入口必须 default 导出一个异步函数");
  let result;
  try {
    result = await handler(event, ctx);
  } catch (error) {
    parentPort?.postMessage({ kind: "exception", text: (error instanceof Error ? error.message : String(error)).slice(0, 4096) });
    return;
  }
  parentPort?.postMessage({ kind: "result", value: event.type === "prompt.afterSend" ? void 0 : result });
}
var data = workerData;
if (data && typeof data == "object" && "compile" in data) {
  let { compile: compile2 } = await Promise.resolve().then(() => (init_compiler(), compiler_exports));
  parentPort?.postMessage(await compile2(data.compile));
} else await run(data);
