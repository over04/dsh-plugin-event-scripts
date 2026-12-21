// 由 npm run build 从 TypeScript 生成。


// src/host/runner.ts
import { parentPort, workerData } from "node:worker_threads";
import { pathToFileURL } from "node:url";
var data = workerData;
if (!data || typeof data != "object" || !("path" in data) || typeof data.path != "string" || !("event" in data) || !data.event || typeof data.event != "object" || !("type" in data.event)) throw Error("无效的脚本参数");
var { path, event } = data, { default: handler } = await import(pathToFileURL(path).href);
if (typeof handler != "function") throw Error("入口必须 default 导出一个异步函数");
var result = await handler(event);
parentPort?.postMessage(event.type === "prompt.afterSend" ? void 0 : result);
