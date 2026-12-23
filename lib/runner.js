// 由 npm run build 从 TypeScript 生成。


// src/host/isolation/runner.ts
import { createInterface } from "node:readline";
import { Console } from "node:console";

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
  } }), { history } = s, turns = [], messages = [], session = {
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
  for (let t of history.turns) {
    let steps = [], turn = { number: t.number, session, usage: t.usage, steps: collection(steps, (step) => step.number) };
    for (let item of t.steps) {
      let attempts = [], step = { number: item.number, turn, usage: item.usage, locked_model: item.model, attempts: collection(attempts, (a) => a.id) };
      for (let a of item.attempts) attempts.push(freeze({ ...a, step }));
      if (event.turn === t.number && event.step === item.number) {
        let attempt = attempts.find((a) => a.id === event.attemptId);
        attempt && Object.assign(step, { attempt }), Object.assign(turn, { step });
      }
      steps.push(freeze(step));
    }
    turns.push(freeze(turn)), event.turn === t.number && Object.assign(session, { turn });
  }
  for (let m of history.messages) {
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
    messages.push(message), s.type === "prompt.afterSend" && event.messageId === m.id && Object.assign(session, { message });
  }
  return { session, project, summary };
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
  return { owner, hook, target, client, log };
}

// src/sandbox/sdk.ts
async function invoke(input, transport2, load) {
  let { snapshot: s, event } = input, settings = settingsOf(s.providers);
  readonly(s);
  let { owner, hook, target, client, log } = resources(s, transport2), { session, project, summary } = sessionOf(input, owner);
  freeze(session);
  let factory = new Media(), media = freeze({ bytes: factory.bytes.bind(factory), base64: factory.base64.bind(factory) }), { submission, plan } = submissionFor(session, new Content(...s.parts), s.canSend, factory), run2 = freeze({ id: s.id, root_id: s.root_id, deadline_ms: s.deadline_ms, hook, log, ...s.writable ? { submission, media } : {} }), ctx = freeze({
    get_settings: () => settings,
    get_run: () => run2,
    ...target ? { get_workspace: () => target } : s.type.startsWith("project.") ? { get_project: () => s.type === "project.closed" ? summary : project } : { get_session: () => session },
    ...s.type.startsWith("input.") ? { get_client: () => client } : {}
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
async function run({ code, event, snapshot }) {
  Object.defineProperty(globalThis, "__dshContent", { value: Content });
  let url = "data:text/javascript;base64," + Buffer.from(code).toString("base64"), result = await invoke({ event, snapshot }, transport, () => import(url));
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
