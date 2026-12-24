# DSH 事件脚本

在 DSH Desktop 和 Web 里用 TypeScript 处理回车输入、整理发给模型的提示词，并在响应开始时记录日志。左侧栏打开 **事件脚本**，在「工作台」写脚本，在「调试」按会话排查问题。

[![DSH Desktop 和 Web](https://img.shields.io/badge/%E5%B9%B3%E5%8F%B0-Desktop%20%2F%20Web-2563eb)](#功能)
[![Git 安装](https://img.shields.io/badge/%E5%AE%89%E8%A3%85-Git-047857)](#git-安装)
[![DSH 0.3.0-rc.4](https://img.shields.io/badge/DSH-0.3.0--rc.4-6d28d9)](docs/compatibility.md)

[快速上手](#快速上手) · [调试日志](#调试日志) · [事件与返回值](#事件与返回值) · [脚本上下文](#脚本上下文) · [文件管理](#文件管理) · [错误处理](#错误处理)

## 功能

| 功能 | 操作与实拍（点击放大） |
| :--- | :--- |
| **工作台** | 切换脚本工作区，搜索文件，打开多个标签编辑。输入 `event.`、`context.` 或 `ctx.` 查看补全。<br><a href="docs/screenshots/workbench.webp"><img src="docs/screenshots/workbench.webp" alt="工作台：脚本工作区、文件树和 TypeScript 编辑器" width="400"></a> |
| **调试** | 每条日志占一行。点选后，右侧显示完整消息、Hook、入口和触发会话，可直接打开脚本。<br><a href="docs/screenshots/debug.webp"><img src="docs/screenshots/debug.webp" alt="调试：按默认工作区和今日工作计划会话定位被拦截的草稿" width="440"></a> |
| **筛选** | 脚本工作区、Hook、事件、DSH 工作区、会话均可搜索。列表可滚动，候选较多时分批显示。<br><a href="docs/screenshots/filters.webp"><img src="docs/screenshots/filters.webp" alt="按中文名称或事件标识搜索事件" width="230"></a> |
| **绑定** | 「编辑工作区 → 添加 Hook → 选择文件」中搜索 `input`，选中已有脚本，点击「绑定」。原文保持不变；也可切回「创建文件」新建入口。<br><a href="docs/screenshots/bind-existing.webp"><img src="docs/screenshots/bind-existing.webp" alt="选择文件：搜索 input，选中 check-input.ts 后可点击绑定" width="285"></a> |
| **启停** | 点放大镜按名称、路径、事件或状态筛选。图中「记录响应」已停用，另两个 Hook 仍开启。关闭整个工作区时，各 Hook 的开关状态会保留。<br><a href="docs/screenshots/hook-switches.webp"><img src="docs/screenshots/hook-switches.webp" alt="工作区已开启，筛选栏展开，记录响应关闭，整理提示词和检查输入开启" width="310"></a> |
| **文件** | 右键文件或点「…」进行新建、剪切、复制、粘贴、删除，也可查看对应 Hook 的日志。<br><a href="docs/screenshots/files.webp"><img src="docs/screenshots/files.webp" alt="已绑定入口的文件菜单与查看 Hook 日志操作" width="154"></a> |
| **窄屏** | 在列表、文件树、编辑器之间切换。点选日志后在列表区域查看详情。<br><a href="docs/screenshots/mobile.webp"><img src="docs/screenshots/mobile.webp" alt="窄屏编辑器" width="111"></a> <a href="docs/screenshots/mobile-debug.webp"><img src="docs/screenshots/mobile-debug.webp" alt="窄屏调试列表" width="111"></a> <a href="docs/screenshots/mobile-hook-switches.webp"><img src="docs/screenshots/mobile-hook-switches.webp" alt="窄屏关闭工作区后，三个 Hook 仍保留各自的开关状态" width="132"></a> |

## Git 安装

从 [dev 分支](https://github.com/over04/dsh-plugin-event-scripts/tree/dev) 安装到 DSH Web 的 `web` 配置：

```sh
dsh plugin --profile web add git+https://github.com/over04/dsh-plugin-event-scripts.git#dev
```

使用其他配置时，将 `web` 替换为实际配置名。当前支持 **DSH 0.3.0-rc.4**，详见[兼容性报告](docs/compatibility.md)。

## 快速上手

1. 在「事件脚本 → 工作台」点击「工作区」旁的 **＋**，创建脚本工作区 `会话事件`。
2. 打开「编辑工作区 → 添加 Hook」，名称填 `检查输入`，监听「用户输入回车」，选择「创建文件」，文件名填 `check-input`。
3. 把下方代码写入入口，按 **⌘S / Ctrl+S** 保存。新建工作区默认关闭。
4. 打开工作区总开关。插件检查所有已勾选的 Hook，通过后整组生效。
5. 回到会话，输入 `/draft 校对计划` 并按回车。草稿会留在输入框，顶部提示「草稿已保留」。切到「调试」可看到「收到回车输入」和「已拦截草稿，未发送」。

```ts
import type { Handler } from 'dsh-event-scripts'

const handler: Handler<'input.enter'> = async (event, ctx) => {
  ctx.get_run().log.info('收到回车输入')
  if (event.text.startsWith('/draft ')) {
    ctx.get_run().log.warn('已拦截草稿，未发送')
    ctx.get_client().notify('草稿已保留')
    return null
  }
  ctx.get_run().log.info('输入检查通过')
  return event
}

export default handler
```

## 编写脚本

启用插件后，输入 `/event-scripts` 可查看[脚本创建示例](skills/event-scripts/references/scripts/project.md)，无需另装技能。

在工作台选择脚本工作区，点击 **在 DSH 中打开**。DSH 以该目录创建或复用普通工作区，打开空白会话。使用「工作区写入」即可编辑。

每个工作区是独立的 Node.js 24+ 项目。入口放在 `src/hooks`，共享代码放在 `src/utils`。插件启动时为所有工作区准备一份 `dsh-event-scripts` SDK。用 VS Code 直接打开脚本工作区即可获得 SDK 类型提示和定义跳转。

要使用项目的命令行工具或其他 npm 依赖，在工作区执行：

```sh
npm install
npm run check
npm run build
npm test
```

- `check` 校验 TypeScript 和工作台生成的 `sdk/bindings.d.ts` 入口契约。新增入口、移动文件或改变事件时，在工作台核对绑定。
- `build` 输出到 `dist/`。`npm test` 先构建，再运行你编写的 Node 测试。可从 `dsh-event-scripts/testing` 导入 `simulate()`，调用构建后的真实入口，模拟存储、日志、通知和投递，不接触真实会话。
- 可以安装能打包进 Node.js 的 npm 依赖。运行时不加载原生扩展，不从项目目录动态查找模块。

**开启后第一次文件变更就关闭整个脚本工作区**，包括外部编辑器保存、批量改名和依赖安装。各 Hook 开关保留。编辑或测试完成后，需要回到工作台手动开启。仅打开目录不影响会话。

**换设备**：退出 DSH 后，将插件数据目录 `data/dsh-plugin-event-scripts/` 下的 `workspaces/` 和 `projects.json` 一起复制到新设备的空白插件数据目录，保留原目录结构。无需复制 `node_modules`。安装并启动插件后，重新开启需要运行的工作区。

## 调试日志

**脚本工作区**是存放 TypeScript 文件和 Hook 的项目；**DSH 工作区**是侧栏里管理会话的工作区。两者分别回答「哪个脚本运行了」和「哪次对话触发了它」。调试筛选只影响显示。

- **从会话查脚本**：选择 DSH 工作区，会话下拉只列出该工作区的会话。可搜会话标题或完整 ID，也可用 ID 的一部分区分同名会话。
- **从脚本查调用**：选择脚本工作区后，Hook 下拉只列出该项目的绑定。也可右键工作区选「查看工作区日志」，或从入口文件、Hook 的「…」选「查看 Hook 日志」。
- **组合筛选**：五个下拉都能直接输入搜索，支持名称及标识，Hook 还可搜入口路径。事件可以搜 `回车` 或 `input.enter`。顶部可选信息、警告、错误；搜索框用空格分隔多个词，结果需要同时包含这些词。点「重置筛选」恢复全部记录。
- **查看详情**：点击单行日志，查看时间、消息、脚本路径、事件、DSH 工作区与会话 ID。点击 Hook 或会话名称可继续筛选；点击入口路径打开源码。右上角可复制日志、关闭详情。
- **没有会话时**：手动开启时产生的编译诊断可选「无会话」。无法从当前 DSH 目录找到归属的会话列在「未归属工作区」下。

调试页保留本次插件运行期间最近 **500 条**记录，每条最多 4096 个字符。暂停只停止界面更新，继续时重新读取近期记录。**清空**会清除所有脚本工作区的调试记录，包括被筛选隐藏的记录。

## 事件与返回值

| 事件 | 触发时机与可修改的内容 |
| :--- | :--- |
| 用户输入回车 `input.enter` | 在输入框按回车提交时触发；点击发送按钮跳过此事件。可修改 `text` 和 `mode`（`queue` 排队、`steer` 插话），`attachmentCount` 为附件数量。 |
| 点击发送 `input.sendClicked` | 按钮点击的只读记录。 |
| 提交前 `input.beforeSubmit` | 回车与按钮的共同入口，可修改 `text` 和 `mode`。 |
| 提示词发送前 `prompt.beforeSend` | DSH 实际取出用户消息、准备交给模型时触发。可修改 `text`，附件保留。 |
| 提示词发送后 `prompt.afterSend` | 模型响应流开始时触发，同一条消息只通知一次。事件只读，无需返回值。 |
| 脚本命令 `command.invoked` | 在绑定表单填写不含 `/` 的名称。读取 `rawInput` 与原件，返回 `null` 完成命令，或返回 `{kind:'error', text:'错误说明'}`。 |

入口默认导出 `Handler<事件名>`。每个事件都有 `type` 和 `timestamp`，其余字段按[事件声明](src/shared/contract/events.d.ts)提供。可改写事件按工作区、绑定顺序运行；`return event` 传递修改，`return null` 拦截并结束处理链。观察事件只读，返回值忽略。

## 脚本上下文

根对象 `ctx` 只提供取对象的方法。以脚本绑定的事件决定可用入口。

| 对象 | 读取方式 |
| :--- | :--- |
| 本次执行 | `ctx.get_run().log.info(text)` 记录日志。`ctx.get_run().hook.workspace` 指向执行脚本的工作区。 |
| 模型设置 | `ctx.get_settings().providers` 保存服务方，各自持有 `models`。`get_models()` 汇总列表，`get_model(ref)` 按服务方和模型标识共同查找。`context_limit` 是该模型的上下文上限，未知时为 `null`。 |
| 会话 | `ctx.get_session().messages`、`turns` 和 `commands` 分别提供消息、轮次与命令目录。`session.kind === 'project'` 时 `session.project` 指向所属项目，独立会话为 `standalone`。 |
| 用量 | `session.usage` 为会话汇总；轮次、步骤和尝试各自拥有 `usage`。未上报的数值为 `null`。 |
| 项目与工作区事件 | `ctx.get_project()` 获取事件所属项目，`ctx.get_workspace()` 获取发生变动的脚本工作区，可通过 `root.list()` 和 `root.get_file(path)` 读取目标目录和文件。 |
| 当前资源 | 事件关联轮次、步骤、单次尝试或消息时，分别提供 `get_turn()`、`get_step()`、`get_attempt()`、`get_message()`。未关联的方法不会出现在该类型中。 |
| 执行与目标 | `get_script_workspace()` 获取运行脚本的工作区。项目成员事件的 `get_session_ref()` 只提供关联会话 ID。 |
| 投递 | 允许投递的事件可用 `get_submission()` 和 `get_media()`；与 `get_run()` 上的同名资源共享对象。 |
| 通知 | `ctx.get_client().notify(text, {level: 'info'})` 即时通知来源会话；项目、工作区、绑定和编辑事件向在线界面发全局通知。 |

### 用量结算时直接通知

将以下入口绑定到 `usage.stepRecorded`。会话前三轮跳过，从第四轮起低于 90% 立即通知；每轮只提醒一次。无需等到下一次输入。

```ts
import type { Handler, VariableSchema } from 'dsh-event-scripts'

const variables = {
  namespace: 'cache-monitor',
  session: { lastWarnedTurn: 0 },
  global: { threshold: 0.9, totalWarnings: 0 },
} satisfies VariableSchema

const handler: Handler<'usage.stepRecorded'> = async (event, ctx) => {
  const {session,global}=ctx.get_vars(variables)
  const cache=event.usage.cache
  if (event.turn<=3 || cache.kind!=='known') return
  if (cache.rate>=await global.threshold.get()) return
  if (!await session.lastWarnedTurn.set_if_greater(event.turn)) return
  ctx.get_client().notify(`第 ${event.turn} 轮缓存命中率 ${(cache.rate*100).toFixed(1)}%`, {level:'warning'})
  await global.totalWarnings.increment()
}

export default handler
```

### 共享变量

把声明导出到工作区的公共模块，多个 Hook 导入同一份声明并调用 `ctx.get_vars(variables)`。用 `satisfies VariableSchema` 保留键名；初始值支持数字、字符串、布尔值和这些值组成的数组（空数组标注为 `[] as string[]` 等）。

| 作用域 | 同一 `namespace` 和变量名的共享范围 |
| --- | --- |
| `session` | 来源会话内，跨 Hook 与脚本工作区；项目成员变化事件也可访问关联会话变量。 |
| `workspace` | 执行脚本所在工作区内的所有 Hook 和会话。 |
| `global` | 当前 DSH 配置下全部脚本工作区、会话与 Hook。 |

三个作用域都持久化。普通 `let` 只在本次执行中有效。跨工作区共享时请使用有业务含义的独立命名空间。旧 `state`、`cache` 仍按绑定隔离。

变量支持 `get()`、`set(value)`、`exists()`、`reset()` 和 `compare_and_set(old, next)`。未保存时读取声明的默认值；`reset()` 删除已保存值。数字支持 `increment()`、`decrement()`、`set_if_greater(n)`，布尔值支持 `toggle()`，数组支持 `push(value)`、`clear()`。更新、比较与计数由宿主原子执行；不要用先读再写代替原子累加。

`simulate(handler, event, {variables, workspaceId})` 可用同一个 `new Map()` 模拟多次调用的变量共享，不传时相互隔离。

### 用两条消息替换一次提交

以下入口仅处理纯文本。第一条收到回答且该轮正常结束后，才发送第二条。两条派生消息都跳过输入和提示词脚本。

```ts
import type { Handler } from 'dsh-event-scripts'

const handler: Handler<'input.beforeSubmit'> = async (event, ctx) => {
  if (event.text !== '分步审阅' || event.attachmentCount) return event
  const { submission } = ctx.get_run()
  submission.dispatch_policy = 'after_success'
  submission.send('先列出需要审阅的文件。')
  submission.send('根据文件清单逐项检查。')
  return null
}

export default handler
```

原生附件在 `prompt.beforeSend` 或 `command.invoked` 中通过 `submission.content.get_attachments()` 取得。`Content` 保留部件顺序；`original_policy` 可选 `first`、`each`、`manual`。新增媒体由 `ctx.get_run().media` 创建并交给宿主校验。文件或目录的 `reference` 生成引用文本。

脚本在独立的 Node.js 子进程中执行。DSH 提供只读文件沙箱；Node 权限模型限制直接访问文件、派生进程和加载原生扩展。脚本文件通过 `ctx.get_run().hook.workspace.root` 读取。绑定、会话和项目分别拥有 `state` 和 `cache`。

## 文件管理

- 右键文件、文件夹或文件树空白处新建文件和目录。可从「添加 Hook → 选择文件」绑定未使用的 `.ts`、`.mts` 入口，声明文件除外。
- **复制**只复制文件内容，不复制绑定；重名时生成「副本」。**剪切 → 粘贴**在同一脚本工作区移动文件或目录时会更新相关入口路径。跨工作区移动已绑定入口，需先移除绑定。
- **移除绑定**保留脚本；**删除**会删除文件或目录，并移除受影响的绑定。确认框会列出相关 Hook；删除成功后，每个移除的绑定触发一次 `hook.unbound`。
- 右键文件或标签可复制名称与路径、定位、用外部应用打开或下载；支持另存为的客户端还会显示「另存为」。选中会话后，可在侧边栏或浮窗预览，或将文件引用添加到对话草稿。
- 「文件」栏顶部的应用按钮打开整个脚本工作区，编辑器右上角的按钮打开当前文件。可用应用由运行 DSH 的电脑提供。

## 错误处理

手动开启时，插件检查已勾选的入口并将项目依赖打包。调用只使用已确认的构建产物，不执行项目提供的 npm 命令，也不直接加载 `dist/`。重启后仍开启的工作区只恢复上次确认的产物；离线修改要先关闭再开启才会应用。

| 情况 | 处理方式 |
| :--- | :--- |
| 入口缺失、编译失败或参数不匹配 | 整个工作区保持关闭，Hook 开关不变。打开工作区设置查看出错入口及原因。 |
| 加载失败、执行超时（15 秒）、返回值不符合约定 | 立即停用并保存该 Hook 的关闭状态，顶部提示错误。Hook 列表保留原因，调试页可查看诊断。其他 Hook 继续处理。 |
| 处理函数内部 `throw` 或异步抛错 | 在调试页记录运行错误，保留启用状态。后续 Hook 使用上一次有效的输入。 |
| 输入脚本已返回 `null`，但模型不支持新增图片或附件被拒收 | 输入框保留原稿并提示原因，原文不会发给模型。Hook 保持启用。 |
| 脚本命令与原生命令重名 | 保留原生命令，停用冲突的绑定并显示错误。换名后重新启用该绑定。 |
| 脚本调用 `ctx.get_run().log.error(text)` 或 `ctx.get_client().notify(text, {level:'error'})` | 分别记录错误或显示提示，脚本仍可继续运行。 |

修复入口或依赖并保存后，在「编辑工作区」确认要运行的 Hook 已勾选，再打开工作区总开关。

[兼容性报告](docs/compatibility.md) · [插件图标](docs/icon.svg) · [插件索引](https://github.com/over04/plugin-index)
