// 由 npm run build 从 TypeScript 生成。


// src/host/isolation/runner.ts
import { createInterface } from "node:readline";
import { Console } from "node:console";

// src/shared/events.ts
function spec(label, fields, scope, depth, action, message) {
  return { label, fields, scope, depth, action, message };
}
var events = {
  "command.invoked": spec("脚本命令执行", "commandId:string; name:string; rawInput:string; text:string; attachmentCount:number", "session", "base", "command", !1),
  "command.started": spec("原生命令开始", "commandId:string; name:string", "session", "base", "observe", !1),
  "command.finished": spec("原生命令完成", "commandId:string; status:string; durationMs:number", "session", "base", "observe", !1),
  "command.failed": spec("原生命令失败", "commandId:string; errorCode:string; message:string", "session", "base", "observe", !1),
  "project.opened": spec("项目打开", "projectId:string; name:string", "project", "base", "observe", !1),
  "project.closed": spec("项目关闭", "projectId:string", "closed", "base", "observe", !1),
  "project.renamed": spec("项目改名", "projectId:string; name:string", "project", "base", "observe", !1),
  "project.sessionAdded": spec("会话加入项目", "projectId:string; sessionId:string", "member", "base", "observe", !1),
  "project.sessionRemoved": spec("会话移出项目", "projectId:string; sessionId:string", "member", "base", "observe", !1),
  "input.enter": spec("用户输入回车", "text:string; mode:Mode; attachmentCount:number", "session", "base", "edit", !1),
  "input.sendClicked": spec("点击发送", "text:string; mode:Mode; attachmentCount:number", "session", "base", "observe", !1),
  "input.beforeSubmit": spec("普通输入提交前", 'text:string; mode:Mode; attachmentCount:number; source:"enter"|"button"; submissionId:string', "session", "base", "edit", !1),
  "prompt.beforeSend": spec("提示词发送前", "messageId:string; turn:number; step:number; text:string", "session", "step", "edit", !0),
  "prompt.afterSend": spec("提示词发送后", "messageId:string; turn:number; step:number; text:string", "session", "step", "observe", !0),
  "inbox.inserted": spec("消息入队", "messageId:string; queue:Mode; position:number", "session", "base", "observe", !1),
  "inbox.claimed": spec("消息出队", "messageId:string; turn:number", "session", "turn", "observe", !1),
  "inbox.discarded": spec("移除排队消息", "messageId:string", "session", "base", "observe", !1),
  "agent.created": spec("代理创建", "agentId:string; source:string", "session", "base", "observe", !1),
  "agent.disposed": spec("代理释放", "agentId:string", "session", "base", "observe", !1),
  "agent.statusChanged": spec("代理状态变化", "agentId:string; status:string", "session", "base", "observe", !1),
  "agent.turnStopping": spec("轮次准备结束", "turn:number", "session", "turn", "observe", !1),
  "agent.error": spec("代理错误", "turn:number; step:number; message:string", "session", "step", "observe", !1),
  "turn.started": spec("轮次开始", "turn:number", "session", "turn", "observe", !1),
  "turn.completed": spec("轮次正常结束", "turn:number; reason:string; stepCount:number", "session", "turn", "observe", !1),
  "turn.cancelled": spec("轮次已取消", "turn:number; reason:string; stepCount:number", "session", "turn", "observe", !1),
  "turn.blocked": spec("轮次被阻止", "turn:number; reason:string; stepCount:number", "session", "turn", "observe", !1),
  "turn.failed": spec("轮次失败", "turn:number; reason:string; stepCount:number", "session", "turn", "observe", !1),
  "turn.limitReached": spec("轮次达到令牌上限", "turn:number; reason:string; stepCount:number", "session", "turn", "observe", !1),
  "turn.interrupted": spec("轮次中断", "turn:number; reason:string; stepCount:number", "session", "turn", "observe", !1),
  "step.proposed": spec("步骤提案", "turn:number; step:number; messageIds:readonly string[]", "session", "step", "observe", !1),
  "step.started": spec("步骤开始", "turn:number; step:number", "session", "step", "observe", !1),
  "step.ended": spec("步骤结束", "turn:number; step:number; durationMs:number", "session", "step", "observe", !1),
  "message.userCommitted": spec("用户消息写入", "messageId:string; text:string; attachmentIds:readonly string[]", "session", "base", "observe", !0),
  "message.assistantCommitted": spec("助手消息写入", "turn:number; step:number; messageId:string; text:string; interrupted:boolean", "session", "step", "observe", !0),
  "message.toolCommitted": spec("工具消息写入", "turn:number; step:number; messageId:string; callId:string; isError:boolean", "session", "step", "observe", !1),
  "message.systemChanged": spec("系统消息更新", "turn:number; step:number; messageId:string", "session", "step", "observe", !1),
  "message.developerChanged": spec("开发者消息更新", "turn:number; step:number; messageId:string", "session", "step", "observe", !1),
  "assistant.attemptRecorded": spec("模型尝试写入", "turn:number; step:number; seq:number", "session", "step", "observe", !1),
  "assistant.textCompleted": spec("助手文本完成", "turn:number; step:number; messageId:string; text:string", "session", "step", "observe", !0),
  "assistant.interrupted": spec("助手输出中断", "turn:number; step:number; messageId:string; text:string", "session", "step", "observe", !0),
  "assistant.toolCallsReady": spec("工具调用已生成", "turn:number; step:number; messageId:string; callIds:readonly string[]; names:readonly string[]", "session", "step", "observe", !1),
  "assistant.firstText": spec("首次输出文本", "turn:number; step:number; attemptId:string; delta:string", "session", "attempt", "observe", !1),
  "tool.requested": spec("模型请求工具", "turn:number; step:number; callId:string; name:string", "session", "step", "observe", !1),
  "tool.settled": spec("工具调用结算", "turn:number; step:number; callId:string; isError:boolean", "session", "step", "observe", !1),
  "tool.groupEnded": spec("本步工具调用完成", "turn:number; step:number; callIds:readonly string[]; failedIds:readonly string[]", "session", "step", "observe", !1),
  "request.headerChanged": spec("请求头更新", "turn:number; step:number; reason:string; startsSeries:boolean", "session", "step", "observe", !1),
  "request.contextChanged": spec("请求路由更新", "turn:number; step:number; provider:string; model:string; contextLimit?:number", "session", "step", "observe", !1),
  "model.capacityChanged": spec("模型容量变化", "oldLimit:number; newLimit:number", "session", "base", "observe", !1),
  "usage.requestRecorded": spec("单次请求用量（含重试与压缩，按请求标识去重）", 'requestId:string; kind:"normal"|"retry"|"compaction"; provider:string|null; model:string|null; usage:Usage', "session", "base", "observe", !1),
  "usage.compactionRecorded": spec("压缩请求用量结算（不并入步骤统计）", "requestId:string; compactionId:string; provider:string|null; model:string|null; usage:Usage; beforeTokens:number|null; afterTokens:number|null", "session", "base", "observe", !1),
  "compaction.started": spec("开始压缩上下文", "compactionId:string", "session", "base", "observe", !1),
  "compaction.completed": spec("压缩已完成", "compactionId:string", "session", "base", "observe", !1),
  "compaction.failed": spec("压缩失败", "compactionId:string; error:string", "session", "base", "observe", !1),
  "compaction.cancelled": spec("压缩已取消", "compactionId:string; error:string", "session", "base", "observe", !1),
  "usage.stepRecorded": spec("步骤用量结算", "turn:number; step:number; usage:Usage", "session", "step", "observe", !1),
  "usage.turnSummed": spec("轮次用量汇总", "turn:number; usage:Usage; partial:boolean", "session", "turn", "observe", !1),
  "stream.started": spec("模型流开始", "turn:number; step:number; attemptId:string", "session", "attempt", "observe", !1),
  "stream.blockOpened": spec("模型流内容块开始", "turn:number; step:number; attemptId:string; index:number; blockType:string", "session", "attempt", "observe", !1),
  "stream.blockClosed": spec("模型流内容块结束", "turn:number; step:number; attemptId:string; index:number; blockType:string", "session", "attempt", "observe", !1),
  "stream.textDelta": spec("模型流文本增量", "turn:number; step:number; attemptId:string; index:number; seq:number; delta:string", "session", "attempt", "observe", !1),
  "stream.toolArgsDelta": spec("模型流工具参数增量", "turn:number; step:number; attemptId:string; index:number; callId:string; bytes:number", "session", "attempt", "observe", !1),
  "stream.usage": spec("模型流用量更新", "turn:number; step:number; attemptId:string; usage:Usage", "session", "attempt", "observe", !1),
  "stream.finish": spec("模型流输出结束", "turn:number; step:number; attemptId:string; reason:string", "session", "attempt", "observe", !1),
  "stream.committed": spec("模型流持久化完成", "turn:number; step:number; attemptId:string; eventType:string; seq:number", "session", "attempt", "observe", !1),
  "stream.abandoned": spec("模型流放弃写入", "turn:number; step:number; attemptId:string", "session", "attempt", "observe", !1),
  "workspace.created": spec("脚本工作区创建", "workspaceId:string; name:string", "workspace", "base", "observe", !1),
  "workspace.renamed": spec("脚本工作区改名", "workspaceId:string; name:string; previous:string", "workspace", "base", "observe", !1),
  "workspace.enabled": spec("脚本工作区开启", "workspaceId:string; name:string", "workspace", "base", "observe", !1),
  "workspace.disabled": spec("脚本工作区关闭", "workspaceId:string; name:string", "workspace", "base", "observe", !1),
  "hook.bound": spec("脚本绑定", "workspaceId:string; hookId:string; eventType:string; entry:string", "workspace", "base", "observe", !1),
  "hook.unbound": spec("脚本解绑", "workspaceId:string; hookId:string; eventType:string; entry:string", "workspace", "base", "observe", !1),
  "hook.manuallyEnabled": spec("脚本启用", "workspaceId:string; hookId:string; eventType:string; entry:string", "workspace", "base", "observe", !1),
  "hook.manuallyDisabled": spec("脚本停用", "workspaceId:string; hookId:string; eventType:string; entry:string", "workspace", "base", "observe", !1),
  "editor.saved": spec("保存脚本文件", "workspaceId:string; path:string; revision:string; previousRevision:string", "workspace", "base", "observe", !1)
}, eventNames = Object.keys(events);
var hasSessionId = (key) => ["session", "member"].includes(events[key].scope), hasTurn = (key) => events[key].depth !== "base", hasStep = (key) => ["step", "attempt"].includes(events[key].depth), hasAttempt = (key) => events[key].depth === "attempt";

// src/sandbox/domain/media.ts
var enc = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function base64(bytes) {
  if (bytes.length > 1024 * 1024) throw Error("MEDIA_TOO_LARGE");
  let result = "";
  for (let i = 0; i < bytes.length; i += 3) {
    let n = bytes[i] << 16 | (bytes[i + 1] ?? 0) << 8 | (bytes[i + 2] ?? 0);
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
    if (!name || name.length > 180 || /[\/\\\x00-\x1f]/.test(name) || !data || data.length > 1398104 || data.length % 4 || !/^[A-Za-z0-9+/]+={0,2}$/.test(data)) throw Error("INVALID_MEDIA");
    let size = data.length / 4 * 3 - (data.endsWith("==") ? 2 : data.endsWith("=") ? 1 : 0);
    if (size > 1048576) throw Error("MEDIA_TOO_LARGE");
    return Object.freeze({
      as_image: async () => {
        if (!/^image\/(png|jpeg|webp|gif)$/.test(media_type)) throw Error("INVALID_IMAGE_TYPE");
        let image = Object.freeze({ kind: "image", name, media_type, size, width: null, height: null });
        return this.#inputs.set(image, { type: "image", name, mediaType: media_type, data }), image;
      },
      as_file: async () => {
        let file = Object.freeze({ kind: "file", name, size });
        return this.#inputs.set(file, { type: "file", name, data }), file;
      }
    });
  }
};
function workingDirectory(root) {
  let entry = (target, input) => {
    let path = input.replace(/\/$/, "");
    if (!path || path.length > 800 || path.split("/").some((x) => !x || x === "." || x === ".." || /[\x00-\x1f\\:"]/u.test(x))) throw Error("INVALID_REFERENCE");
    let name = path + (target === "directory" ? "/" : ""), text = /\s/.test(name) ? '@"' + name + '"' : "@" + name, reference = Object.freeze({ kind: "reference", target, path: name, text });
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
  if (value && typeof value == "object" && !Object.isFrozen(value)) {
    freeze(value);
    for (let item of Object.values(value)) readonly(item);
  }
  return value;
}
function collection(data, key) {
  let index;
  return freeze({
    async get(k) {
      return index ??= new Map(data.map((item) => [key(item), item])), index.get(k) ?? null;
    },
    async *query() {
      yield* data;
    }
  });
}
function byteLength(text) {
  let n = 0;
  for (let c of text) {
    let cp = c.codePointAt(0);
    n += cp < 128 ? 1 : cp < 2048 ? 2 : cp < 65536 ? 3 : 4;
  }
  return n;
}

// src/sandbox/domain/content.ts
var Content = class {
  parts;
  constructor(...parts) {
    this.parts = freeze([...parts]), freeze(this);
  }
  get_images() {
    return freeze(this.parts.filter((part) => typeof part != "string" && part.kind === "image"));
  }
  get_files() {
    return freeze(this.parts.filter((part) => typeof part != "string" && part.kind === "file"));
  }
  get_references() {
    return freeze(this.parts.filter((part) => typeof part != "string" && part.kind === "reference"));
  }
  get_quotes() {
    return freeze(this.parts.filter((part) => typeof part != "string" && part.kind === "quote"));
  }
  get_attachments() {
    return freeze(this.parts.filter((part) => typeof part != "string" && (part.kind === "image" || part.kind === "file")));
  }
};

// src/sandbox/domain/session.ts
function sessionOf({ snapshot: s, event }, owner) {
  let project = s.project ? freeze({
    id: s.project.id,
    name: s.project.name,
    root: freeze({ path: s.project.path }),
    ...owner("project"),
    sessions: collection(s.project.members.map((id) => freeze({ id, project_id: s.project.id })), (item) => item.id)
  }) : null, summary = project && freeze({ id: project.id, name: project.name }), definitions = s.commands.map((data) => {
    let command = freeze({ ...data, prepare(raw_input, attachments = []) {
      if (attachments.length && (!data.accepts_attachments || data.name === "goal" && /^\s*(pause|resume|clear)(?:\s|$)/.test(raw_input))) throw Error("ATTACHMENTS_NOT_ALLOWED");
      return freeze({ kind: "command", command, raw_input, attachments: freeze([...attachments]) });
    } });
    return command;
  }), commands = freeze({ ...collection(definitions, (d) => d.name), async parse(line) {
    let match = /^\/([a-z][a-z0-9_-]*)(?=$|[\t\n\r ])/.exec(line), command = match && definitions.find((d) => d.name === match[1]);
    return command && match ? command.prepare(line.slice(match[0].length)) : null;
  } }), { history } = s, turns = [], messages = [], membership = project ? { kind: "project", project } : { kind: "standalone" }, currentTurn, currentStep, currentAttempt, currentMessage, session = {
    ...membership,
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
  for (let t of history.turns) {
    let steps = [], turn = { number: t.number, session, usage: t.usage, steps: collection(steps, (step) => step.number) };
    for (let item of t.steps) {
      let attempts = [], step = { number: item.number, turn, usage: item.usage, locked_model: item.model, attempts: collection(attempts, (a) => a.id) };
      for (let a of item.attempts) attempts.push(freeze({ ...a, step }));
      if (event.turn === t.number && event.step === item.number) {
        let attempt = attempts.find((a) => a.id === event.attemptId);
        currentStep = step, currentAttempt = attempt, attempt && Object.assign(step, { attempt }), Object.assign(turn, { step });
      }
      steps.push(freeze(step));
    }
    turns.push(freeze(turn)), event.turn === t.number && (currentTurn = turn, Object.assign(session, { turn }));
  }
  let related = events[s.type].message && typeof event.messageId == "string" ? event.messageId : void 0, rows = [...history.messages];
  if (related !== void 0 && !rows.some((m) => m.id === related)) {
    let user = s.type.startsWith("prompt.") || s.type === "message.userCommitted";
    rows.push({ id: related, role: user ? "user" : "assistant", seq: 0, text: String(event.text ?? "") });
  }
  for (let [index, m] of rows.entries()) {
    let message = freeze({
      ...m,
      session,
      content: new Content(m.text),
      quote({ start, end } = { start: 0, end: m.text.length }) {
        let splits = (i) => /[\uD800-\uDBFF]/.test(m.text.charAt(i - 1)) && /[\uDC00-\uDFFF]/.test(m.text.charAt(i));
        if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end < start || end > m.text.length || splits(start) || splits(end)) throw Error("INVALID_RANGE");
        return freeze({ kind: "quote", message_id: m.id, text: m.text.slice(start, end) });
      }
    });
    index < history.messages.length && messages.push(message), related === m.id && (currentMessage = message, Object.assign(session, { message }));
  }
  return { session, project, summary, currentTurn, currentStep, currentAttempt, currentMessage };
}

// src/sandbox/domain/settings.ts
function settingsOf(providers) {
  let entries = providers.map((p) => ({ ...p, models: p.models.map((model) => ({
    ...model,
    estimate_tokens(text) {
      return Math.ceil(byteLength(text) / 4);
    }
  })) })), get_provider = (id) => entries.find((p) => p.id === id) ?? null;
  return readonly({
    providers: entries,
    get_provider,
    get_models: () => freeze(entries.flatMap((p) => p.models)),
    get_model: ({ provider_id, model_id }) => get_provider(provider_id)?.models.find((m) => m.model_id === model_id) ?? null
  });
}

// src/sandbox/domain/submission.ts
function submissionFor(session, content, canSend, media) {
  let originals = content.get_attachments(), messages = [], plan = { mode: "queue", original_policy: "first", dispatch_policy: "enqueue", messages }, bytes = 0, unlocked = () => {
    if (messages.length) throw Error("OPTIONS_LOCKED");
  }, missing = () => originals.some((_, i) => !messages.some((parts) => parts.includes(i)));
  return { submission: freeze({
    session,
    content,
    get intents() {
      return freeze(messages.map((_, index) => freeze({ index, kind: "message" })));
    },
    get mode() {
      return plan.mode;
    },
    set mode(value) {
      unlocked(), plan.mode = value;
    },
    get original_policy() {
      return plan.original_policy;
    },
    set original_policy(value) {
      unlocked(), plan.original_policy = value;
    },
    get dispatch_policy() {
      return plan.dispatch_policy;
    },
    set dispatch_policy(value) {
      unlocked(), plan.dispatch_policy = value;
    },
    send(body) {
      if (!canSend) throw Error("DELIVERY_UNAVAILABLE");
      if (messages.length >= 8 || plan.mode === "steer" && (messages.length || plan.dispatch_policy !== "enqueue")) throw Error("INVALID_DELIVERY");
      let parts = (body instanceof Content ? body.parts : [body]).map((p) => {
        if (typeof p == "string") return p;
        if (p.kind === "quote" || p.kind === "reference") return p.text;
        let encoded = media.lookup(p);
        if (encoded) return encoded;
        let index = originals.indexOf(p);
        if (index < 0) throw Error("UNBOUND_ATTACHMENT");
        return index;
      });
      if (!parts.some((p) => typeof p != "string" || p.trim())) throw Error("EMPTY_INPUT");
      let size = byteLength(parts.filter((p) => typeof p == "string").join(""));
      if (bytes + size > 65536) throw Error("DELIVERY_TOO_LARGE");
      return bytes += size, freeze({ kind: "message", index: messages.push(parts) - 1 });
    },
    discard() {
      messages.length = 0, bytes = 0;
    },
    async preview() {
      return { message_count: messages.length, bytes, errors: plan.original_policy === "manual" && missing() ? ["UNASSIGNED_PART"] : [] };
    }
  }), plan };
}

// src/shared/variables.ts
var scopes = ["session", "workspace", "global"];
function scalar(value) {
  return typeof value == "string" || typeof value == "boolean" || typeof value == "number" && Number.isFinite(value);
}
function validVariable(value) {
  return scalar(value) || Array.isArray(value) && value.every(scalar);
}

// src/sandbox/variables.ts
function bindVariables(schema, session, request) {
  let { namespace } = schema;
  if (typeof namespace != "string" || !namespace.trim() || namespace.length > 128) throw Error("INVALID_VARIABLE_NAMESPACE");
  let groups = {};
  for (let scope of scopes) {
    let defaults = schema[scope];
    if (!defaults || scope === "session" && !session) continue;
    let entries = Object.entries(defaults).map(([key, value]) => {
      if (!key || key.length > 256 || !validVariable(value)) throw Error("INVALID_VARIABLE_DEFAULT: " + key);
      let initial = Array.isArray(value) ? [...value] : value, call = (action, ...args) => request("variable", { scope, namespace, key, initial, action, args }), handle = {
        get: () => call("get"),
        exists: () => call("exists"),
        reset: () => call("reset"),
        set: (v) => call("set", v),
        compare_and_set: (old, next) => call("compare_and_set", old, next),
        ...typeof value == "number" ? {
          increment: (n = 1) => call("increment", n),
          decrement: (n = 1) => call("decrement", n),
          set_if_greater: (n) => call("set_if_greater", n)
        } : {},
        ...typeof value == "boolean" ? { toggle: () => call("toggle") } : {},
        ...Array.isArray(value) ? { push: (v) => call("push", v), clear: () => call("clear") } : {}
      };
      return [key, freeze(handle)];
    });
    groups[scope] = freeze(Object.fromEntries(entries));
  }
  return freeze(groups);
}

// src/sandbox/resources.ts
function resources(s, transport2) {
  let request = async (op, args) => {
    let reply = JSON.parse(await transport2.request(JSON.stringify({ op, ...args })));
    if (reply.error) throw Error(reply.error);
    return readonly(reply.result);
  }, owner = (owner2) => {
    let store = (kind) => {
      let read = {
        get: (key) => request("get", { owner: owner2, kind, key }),
        has: async (key) => await read.get(key) !== null
      };
      return s.writable ? freeze({
        ...read,
        set: (key, value, options) => request("set", { owner: owner2, kind, key, value, options }),
        delete: (key, options) => request("delete", { owner: owner2, kind, key, options })
      }) : freeze(read);
    };
    return { state: store("state"), cache: store("cache") };
  };
  function workspace(data) {
    let root = freeze({
      path: data.root,
      list: () => request("list", { id: data.id }),
      async get_file(path) {
        let text = await request("read", { id: data.id, path });
        return freeze({ path, async read_text() {
          return text;
        } });
      }
    });
    return freeze({ ...data, root, hooks: collection(data.hooks, (h) => h.id) });
  }
  let ws = workspace(s.workspace), target = s.target?.id === ws.id ? ws : s.target && workspace(s.target), hook = freeze({ ...s.hook, workspace: ws, ...owner("hook") }), logAt = (level) => (text) => transport2.post(JSON.stringify({ kind: "log", level, text: String(text).slice(0, 4096) })), log = freeze({ info: logAt("info"), warn: logAt("warn"), error: logAt("error") }), client = freeze({ notify(text, { level = "info", hold_ms } = {}) {
    transport2.post(JSON.stringify({ kind: "notify", text: String(text).trim().slice(0, 500), level, holdMs: hold_ms }));
  } });
  return { owner, hook, target, client, log, variables: (schema) => bindVariables(schema, hasSessionId(s.type), request) };
}

// src/sandbox/sdk.ts
async function invoke(input, transport2, load) {
  let { snapshot: s, event } = input, settings = settingsOf(s.providers);
  readonly(s);
  let { owner, hook, target, client, log, variables } = resources(s, transport2), { session, project, summary, currentTurn, currentStep, currentAttempt, currentMessage } = sessionOf(input, owner);
  freeze(session);
  let factory = new Media(), media = freeze({ bytes: factory.bytes.bind(factory), base64: factory.base64.bind(factory) }), { submission, plan } = submissionFor(session, new Content(...s.parts), s.canSend, factory), run2 = freeze({ id: s.id, root_id: s.root_id, deadline_ms: s.deadline_ms, hook, log, ...s.writable ? { submission, media } : {} }), { scope, message } = events[s.type], member = freeze({ id: event.sessionId }), ctx = freeze({
    get_config: () => s.settings ?? freeze({}),
    get_settings: () => settings,
    get_run: () => run2,
    get_script_workspace: () => hook.workspace,
    get_client: () => client,
    get_vars: variables,
    ...scope === "session" ? { get_session: () => session } : {},
    ...scope === "workspace" ? { get_workspace: () => target } : {},
    ...scope === "project" || scope === "member" || scope === "closed" ? { get_project: () => scope === "closed" ? summary : project } : {},
    ...scope === "member" ? { get_session_ref: () => member } : {},
    ...hasTurn(s.type) ? { get_turn: () => currentTurn } : {},
    ...hasStep(s.type) ? { get_step: () => currentStep } : {},
    ...hasAttempt(s.type) ? { get_attempt: () => currentAttempt } : {},
    ...message ? { get_message: () => currentMessage } : {},
    ...s.writable ? { get_submission: () => submission, get_media: () => media } : {}
  }), { default: handler } = await load();
  if (typeof handler != "function") throw Error("入口必须 default 导出函数");
  let value;
  try {
    value = await handler(s.writable ? event : readonly(event), ctx);
  } catch (error) {
    return JSON.stringify({ kind: "exception", text: String(error instanceof Error ? error.message : error).slice(0, 4096) });
  }
  return JSON.stringify({ kind: "result", value: s.writable ? value : void 0, plan: value === null && plan.messages.length ? plan : void 0 });
}

// src/host/isolation/runner.ts
var lines = createInterface({ input: process.stdin, crlfDelay: 1 / 0 }), write = process.stdout.write.bind(process.stdout);
globalThis.console = new Console(process.stderr);
var pending = /* @__PURE__ */ new Map(), count = 0;
function send(body) {
  write(body + `
`);
}
var transport = {
  post(body) {
    if (++count > 256 || body.length > 32e3) throw Error("脚本日志超限");
    send(body);
  },
  request(body) {
    if (++count > 256 || body.length > 131072 || pending.size >= 16) throw Error("脚本调用超限");
    return new Promise((resolve) => {
      pending.set(count, resolve), send(JSON.stringify({ kind: "rpc", seq: count, body }));
    });
  }
};
async function run({ code, event, snapshot, loadOnly }) {
  Object.defineProperty(globalThis, "__dshContent", { value: Content });
  let url = "data:text/javascript;base64," + Buffer.from(code).toString("base64");
  if (loadOnly) {
    if (typeof (await import(url)).default != "function") throw Error("入口必须 default 导出函数");
    send(JSON.stringify({ kind: "result" }));
    return;
  }
  let result = await invoke({ event, snapshot }, transport, () => import(url));
  send(result);
}
lines.once("line", (first) => {
  lines.on("line", (line) => {
    let { seq, body } = JSON.parse(line);
    pending.get(seq)?.(body), pending.delete(seq);
  }), run(JSON.parse(first)).catch((error) => {
    send(JSON.stringify({ kind: "failure", text: String(error instanceof Error ? error.message : error).slice(0, 4096) }));
  });
});
lines.on("close", () => process.exit(0));
