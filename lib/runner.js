// 由 npm run build 从 TypeScript 生成。


// src/host/runner.ts
import { parentPort, workerData } from "node:worker_threads";
import { pathToFileURL } from "node:url";

// src/host/files.ts
import { lstat, mkdir, readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
var editable = /\.(?:[cm]?[jt]s|tsx|jsx|json|md|txt|ya?ml|css)$/i, maxBytes = 1024 * 1024, valid = (part) => !!part && !part.startsWith(".") && part !== "node_modules" && !/[\\:\x00-\x1f]/.test(part);
async function directory(path2, create = !1) {
  if (create && await mkdir(path2, { recursive: !0, mode: 448 }), !(await lstat(path2)).isDirectory()) throw Error("工作区目录无效，不支持符号链接");
  return path2;
}
async function listFiles(root2) {
  let result2 = [], visit = async (dir, prefix) => {
    let items = await readdir(dir, { withFileTypes: !0 });
    items.sort((a, b) => Number(b.isDirectory()) - Number(a.isDirectory()) || a.name.localeCompare(b.name));
    for (let item of items) {
      if (!valid(item.name) || item.isSymbolicLink()) continue;
      let path2 = prefix + item.name;
      if (result2.length >= 3e3) throw Error("项目文件过多，最多显示 3000 个条目");
      item.isDirectory() ? (result2.push({ path: path2, directory: !0 }), await visit(await directory(join(dir, item.name)), path2 + "/")) : item.isFile() && editable.test(path2) && result2.push({ path: path2, directory: !1 });
    }
  };
  return await visit(root2, ""), result2;
}
async function resolveFile(root2, path2, creating = !1) {
  let parts = path2.split("/");
  if (!editable.test(path2) || !parts.every(valid)) throw Error("无效的工作区路径");
  let dir = root2;
  for (let name2 of parts.slice(0, -1)) dir = await directory(join(dir, name2), creating);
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

// src/host/runner.ts
function named(value) {
  return !!value && typeof value == "object" && "id" in value && typeof value.id == "string" && "name" in value && typeof value.name == "string";
}
var data = workerData;
if (!data || typeof data != "object" || !("path" in data) || typeof data.path != "string" || !("workspace" in data) || !named(data.workspace) || !("root" in data.workspace) || typeof data.workspace.root != "string" || !("hook" in data) || !named(data.hook) || !("entry" in data.hook) || typeof data.hook.entry != "string" || !("event" in data) || !data.event || typeof data.event != "object" || !("type" in data.event)) throw Error("无效的脚本参数");
var { path, event } = data, { id, name, root } = data.workspace, notify = (level) => (message, holdMs) => {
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
  hook: { id: data.hook.id, name: data.hook.name, entry: data.hook.entry },
  workspace: { id, name, root, files: {
    list: async () => listFiles(await directory(root)),
    readText: async (relative) => readText(await resolveFile(await directory(root), relative))
  } }
}, { default: handler } = await import(pathToFileURL(path).href);
if (typeof handler != "function") throw Error("入口必须 default 导出一个异步函数");
var result = await handler(event, ctx);
parentPort?.postMessage({ kind: "result", value: event.type === "prompt.afterSend" ? void 0 : result });
