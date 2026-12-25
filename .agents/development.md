# 事件脚本插件开发说明

本文统一规定插件行为、实现要求和验证方法。行为变更时直接修订对应章节，不追加日期、提交号或开发日志。使用方法见[项目首页](../README.md)。[兼容性报告](../docs/compatibility.md)仅记录 DSH 版本、验证环境、范围和结果。

| 修改范围 | 对应章节 |
| --- | --- |
| 执行顺序与异常处理 | [Hook 执行规则](#hook-执行规则) · [故障隔离](#故障隔离) |
| 技能文档、工具权限与验收 | [技能与验收](#技能与验收) |
| 宿主事件、消息投递与运行环境 | [DSH 接入](#dsh-接入) · [上下文与变量](#上下文与变量) |
| 工作区管理、文件操作与日志 | [工作台与文件](#工作台与文件) · [通知与调试](#通知与调试) |
| 验证与提交 | [专项验证](#专项验证) · [开发流程](workflow.md) |

## Hook 执行规则

### 调用顺序

[Runtime.run](../src/host/runtime/dispatch.ts) 等待 `Store.ready` 完成，按工作区顺序和各工作区内的 Hook 顺序串行执行。工作区和 Hook 均须启用，事件类型和生效范围须匹配。工作区总开关不改变各 Hook 的勾选状态。

每次调用使用独立的受限 Node.js 子进程。宿主只接受事件允许修改的字段，保留原始会话、消息、附件和时间信息。

| 事件 | 有效结果 | 拦截规则 |
| --- | --- | --- |
| `input.enter` | 校验完整输入事件，仅采用 `text` 与 `mode`（`queue` 或 `steer`） | `null` 停止回车提交和后续 Hook |
| `input.beforeSubmit` | 回车和按钮提交均采用 `text` 与 `mode`，保留提交标识 | `null` 拦截提交，替换投递另需一次性确认 |
| `prompt.beforeSend` | 校验类型和文本，仅采用 `text`，保留附件 | `null` 移除当前消息，后续消息照常处理 |
| `command.invoked` | 使用原始参数和已通过校验的附件 | `null` 表示完成，`{kind:'error', text}` 取消暂存的发送操作 |
| 其他事件 | 按来源顺序处理，忽略返回值 | 只读事件不能拦截 |

### 故障隔离

处理函数失败时，宿主放弃本次修改，后续 Hook 接收最近一次通过校验的输入。首个 Hook 失败时保留原始输入。异常不得转换为 `null`。处理函数已返回 `null` 时，替换投递失败仍保留拦截决定。

| 故障或操作 | 处理方式 | 后续执行 |
| --- | --- | --- |
| 入口或依赖缺失、编译失败、默认导出或参数签名错误 | 工作区保持关闭，记录故障入口 | 不参与调度 |
| 模块加载或初始化失败、子进程异常退出、执行超过 15 秒、返回值无效 | 停用故障 Hook，记录并显示错误 | 继续执行其他 Hook |
| 处理函数抛出异常或返回的 Promise 被拒绝 | 记录运行错误与宿主日志。默认保持启用，达到设置的连续失败次数后停用 | 继续执行其他 Hook |
| 替换消息、媒体校验或暂存失败 | 向来源会话提示原因，保留草稿或返回命令错误 | 结束本次处理 |
| 脚本调用 `log.error()` 或 `notify()` 发送错误信息 | 写入日志或显示通知，保持启用 | 处理函数继续执行 |
| 请求取消或插件卸载 | 终止任务，不因取消而停用 Hook | 不再启动后续 Hook |

[脚本执行环境](../src/sandbox/sdk.ts) 仅捕获 `await handler(event, ctx)` 内的异常，并以 `exception` 类型返回。宿主将其识别为 `HandlerException`。模块加载、消息解析和返回值校验必须在该捕获范围之外。

### 创建与启用

新建的[脚本工作区](../src/host/workspace/template.ts)是默认关闭的 Node.js 项目。启动时，插件在数据目录的 `node_modules/dsh-event-scripts` 中[更新共享 SDK](../src/host/workspace/sdk.ts)。Node.js 和 VS Code 从 `workspaces/<id>` 向上查找该包。项目内的 `sdk/bindings.d.ts` 记录入口与事件。项目命令见[本地命令行](../skills/event-scripts/references/user/cli.md)。

[启用前检查](../src/host/workspace/preflight.ts)先监听项目目录及其子目录，再由[编译线程](../src/host/isolation/compiler.ts)检查已勾选的入口、依赖、默认导出与 SDK 参数类型。esbuild 将每个入口和依赖打包为独立的 ESM，单个入口上限为 8 MiB。项目编译时限为 60 秒。编译失败或编译期间文件发生变更时，工作区保持关闭。宿主不执行项目脚本或加载项目构建配置。

已确认的构建保存在编辑目录之外。宿主重启时仅恢复已开启工作区的上次确认版本，不编译离线修改。[Store.prepare](../src/host/workspace/store.ts) 只读取当前运行版本，不遍历目录或逐次检查依赖的修改时间。

### 文件变更与停用

`fs.watch` 首次报告变更或监听失败时，宿主撤销当前构建、停止监听、取消正在执行的任务、注销命令并保存关闭状态。工作台内的文件修改也会停用工作区。重启或测试均不会自动开启已关闭的工作区。

观察事件、一次性确认凭据和等待会话空闲的消息均关联触发时的构建。重新开启后，旧任务仍然失效。重新勾选未包含在当前构建中的入口时，须再次开启工作区以重新编译。

## 技能与验收

### 技能文档

[构建脚本](../scripts/build.ts) 仅将[技能入口](../skills/event-scripts/SKILL.md)的元数据和正文嵌入宿主。[插件入口](../src/index.ts) 通过可选的 `skills` 服务注册技能，`resourceBase` 指向包内技能目录。卸载插件时 DSH 注销技能。

| 位置 | 维护内容 |
| --- | --- |
| `SKILL.md` | 目标、必须遵守的权限边界、验收条件、任务导航 |
| `references/scripts/` | 工作区与绑定、文件操作、事件、SDK、业务示例 |
| `references/testing/` | 声明式用例、验收与故障处理 |
| `references/user/` | 工作台、调试和用户手动运行的 CLI |

新增指南须在技能入口对应分组中添加 Markdown 相对链接。每项规则在所属专题中完整说明，其他章节通过链接引用。

### 工具权限与配置写入

[脚本模式](../src/host/skill/policy.ts) 使用可选的 `tools` 服务注册脚本工具和权限检查。用户输入 `/event-scripts`、加载技能或使用脚本工具时启用。用户单独发送 `/event-scripts 退出` 或 Agent 释放时解除。

普通文件读取仅允许访问本技能的 `SKILL.md` 和 `references/` 内的 Markdown 文件。其余操作限于脚本工具、用户询问和进度记录。禁止任意代码执行、终端访问、内部接口探测及插件管理。删除与修复须经用户确认，工作区只能由用户开启。

`event_scripts` 和本地 CLI 共用[脚本操作](../src/host/skill/actions.ts)。CLI 通过[私有请求目录](../src/host/skill/inbox.ts)传递有大小和时间限制的 JSON 请求，不连接 HTTP 服务。宿主未就绪、无法确定目标实例或请求超时，CLI 均不直接写入索引。

工作台和技能共用[宿主管理操作](../src/host/operations.ts)。`Store` 按顺序写入配置。独占写锁和版本比较防止旧数据覆盖新配置。索引中存在无效记录时，宿主先保存完整备份，再隔离无效项。

### 验收与版本

[验收程序](../src/host/workspace/verify.ts) 与手动开启工作区使用同一个编译器。模拟执行仅在隔离子进程中进行，通知、日志、变量和投递结果存入模拟环境。检查阶段和通过条件见[验收条件与运行状态](../skills/event-scripts/references/testing/verify.md)。

版本计算包括 SDK、可编辑文件内容、绑定、勾选状态、规则与配置。已确认的构建必须包含 SDK 标识和版本号。界面分别显示源码版本、验收版本和运行版本。

## DSH 接入

### 输入与消息投递

[客户端适配器](../src/client/platform/host.ts) 在 DSH 完成输入判定和引用序列化后处理 `conversation.sendSession`。`sendingAttempt.submission.source` 区分回车和按钮提交，未知来源按原流程发送。卸载时仅恢复仍由本插件替换的方法。

[发送前处理](../src/host/bridge/agent.ts) 通过 `agent/pre-step` 保留后续处理器的决定，只处理本次取出的用户消息。首步消息全部被拦截后，DSH 可能暂停执行。此时若队列仍有用户或脚本消息，宿主优先通过 `wake()` 恢复执行，旧版使用 `wakeDriver()`，避免重复提交。

宿主按会话、轮次、步骤和消息 ID，将 `session/event` 中的 `user/message` 与 `agent/assistant-stream` 的首次 `start` 对应。模型重试或工具调用后的后续步骤不重复触发通知。升级 DSH 时须复核这些接口。

[消息校验](../src/host/delivery/materialize.ts)仅在处理函数返回 `null` 后接收暂存的发送请求。草稿包含上传凭据时，原始附件由 `prompt.beforeSend` 处理。附件类型、消息数量和文本大小限制见[消息投递与附件](../skills/event-scripts/references/scripts/delivery.md)。

[投递队列](../src/host/delivery/queue.ts)为每条消息分配独立标识和来源。`after_success` 要求同一条消息已被取出并写入会话、已收到完整回答且轮次正常结束。[后续投递](../src/host/delivery/deferred.ts)按会话顺序等待 `whenIdle()`，每次发送前重新确认会话空闲。脚本生成的消息和历史消息不再触发用户输入处理。宿主保留最近一小时内至多 8192 条记录，用于识别重复提交。

### 事件处理顺序

[会话状态](../src/host/bridge/session-activity.ts)跨轮次记录用户请求的 `running`、`idle` 状态及最近一次已知的上下文容量。混合批次逐条判定消息来源，仅用户消息触发相应的观察事件。

[事件目录](../src/shared/events.ts)中的 `scope`、`depth`、`action` 和 `message` 分别规定资源归属、调用层级、允许的操作和关联消息。构建时生成[独立类型声明](../scripts/build/declarations.ts)，供沙箱、宿主和编辑器共同使用。新增事件时须同步更新[事件字段与注释](../src/shared/contract/events.d.ts)。

宿主按代理、命令、项目和轮次分别接收事件。[命令注册](../src/host/workspace/registrations.ts)失败时，宿主停用对应绑定、保存原因并通知工作台。解决冲突后可手动重新启用。

`usage.requestRecorded` 取自包含用量的模型请求记录或压缩摘要。同一步骤内的后续请求标记为 `retry`。宿主独立处理 `compaction/start`、`compaction/summary` 和 `compaction/end`，包括轮次之外的压缩。`end` 记录取消或中止时触发 `compaction.cancelled`，其他错误触发 `compaction.failed`。压缩用量不计入步骤汇总。

同一会话的观察事件依次执行，最多同时处理 4 个任务。待处理任务达到 104 项后，剩余 24 个位置仅接收轮次、用量和压缩事件。历史缓存只读取新增的已提交记录，不写入单个事件临时构造的数据。

### 构建与隔离

构建结果包括宿主、编译线程和 Node.js 子进程的三个 ESM 入口，以及 Web 客户端的立即执行函数。DSH 模块加载器提供 React 和界面组件。CodeMirror、协议校验和路径处理代码随插件打包。

[沙箱入口](../src/sandbox/sdk.ts)按事件类型提供方法和资源。[进程执行器](../src/host/isolation/process.ts)使用 `sandbox.confine` 限制文件访问，并启用 Node.js 权限控制。子进程不继承宿主凭据或预加载选项。

[子进程](../src/host/isolation/runner.ts)通过标准输入输出传输有大小限制的 JSON 消息。[消息处理器](../src/host/runtime/execute.ts)负责受限资源的读写。共享 SDK 与编译线程使用同一份[类型声明](../src/shared/hooks.d.ts)。运行时由沙箱提供 `Content`，不加载磁盘上的模拟工具。

## 上下文与变量

### 资源访问

[ContextMap](../src/shared/contract/context.d.ts) 仅提供事件关联的资源。会话事件中的轮次、步骤和尝试与嵌套对象引用一致。会话的 `kind` 区分独立会话和项目会话。只读事件禁止改写事件内容和投递消息，允许通知和共享变量操作。

[宿主服务](../src/host/platform/catalogs.ts)读取命令描述并根据成员关系确定所属项目。成员增删事件仅提供关联会话标识。项目关闭事件仅提供项目摘要。

项目根目录在 DSH 0.4 中由 `workspaceRegistry.environments.mainDirectory(defaultEnvironmentId)` 提供，旧版读取 `Workspace.path`。会话工作目录独立于项目根目录：使用 `host()` 或过渡版的 `environment()` 判断是否远程，远程时 `cwd` 为空；只有 `get()` 的旧版按本地目录读取。

`ctx.get_run().hook.workspace` 指向脚本所在工作区。`ctx.get_workspace()` 指向工作区、绑定或编辑事件涉及的目标工作区。宿主仅允许当前调用读取这两个工作区的目录。

### 配置与用量

编译器只读取入口导出的静态 `config` 字面量。字段类型和取值范围校验通过后，处理函数通过 `ctx.get_config()` 读取确认值。调用前应用范围筛选，默认不限制范围。

[模型目录](../src/host/platform/models.ts)按服务方和模型标识查询容量，未知值为 `null`。目录变更后重新查询。[历史记录](../src/host/platform/history.ts)按实际请求更新当前步骤使用的模型，不修改此前的步骤。

[用量统计](../src/host/platform/usage.ts)分别计算普通输入、缓存读取与缓存写入，三者互不重叠。缺少缓存写入量时，仅在总量和输出量准确的情况下用两者之差计算分母。缓存读取量缺失、计数矛盾或分母为零时不提供命中率。多个步骤或请求的命中率按输入总量加权。

### 状态存储

[共享变量](../src/shared/contract/variables.d.ts)的存储键由配置、作用域、所属资源 ID、命名空间及变量名组成，不含绑定 ID。`session` 使用事件所属会话 ID，`workspace` 使用脚本所在工作区 ID，`global` 不附加资源 ID。未写入的变量返回声明的默认值。单值上限为 64 KiB，共享变量与绑定状态合计不超过 8 MiB 和 8192 项。`state` 与 `cache` 按执行绑定和所属资源隔离。

[宿主存储](../src/host/runtime/storage.ts)在同一队列中依次校验、比较和更新数据，先写入临时文件，再通过原子重命名替换原文件。重置变量时须核对版本。模拟环境和宿主使用[相同的变量操作](../src/shared/variables.ts)。

DSH rc.4 不提供会话删除通知。持久化服务就绪后，仅当查询明确返回 `SessionPersistenceNotFoundError` 时，才清理该会话中查询期间未变更的变量。释放 Agent 或查询出现其他错误时保留数据。

## 工作台与文件

### 存储与归档

`dshPath('data', plugin)` 确定数据目录。工作区索引 `projects.json` 和构建目录 `builds/` 位于可编辑目录之外，仅接受当前格式。新建入口位于 `src/hooks`，已有入口须为工作区内的 `.ts` 或 `.mts` 普通文件，声明文件除外。文本文件上限为 1 MiB。

[文件操作](../src/host/workspace/file-actions.ts)校验工作区相对路径。移动入口或上级目录时同步更新绑定。删除文件后，每个实际移除的绑定触发一次 `hook.unbound`。索引写入失败时恢复原路径，不发布事件。脚本剪贴板与工作台实例同时销毁，不修改系统文本剪贴板。

保存文件或变更配置时保留最近 20 份快照。恢复时同时还原源码和绑定，保留工作区 ID，工作区保持关闭。

[归档操作](../src/host/workspace/archive.ts)在移动目录前停用当前构建。目录移动失败时撤销本次变更。删除工作区保留原生会话和跨工作区共享的状态。回收站默认不自动清理。设置期限后，宿主在启动和访问回收站时清理过期项目。

复制或导入工作区时，宿主重新分配 ID、重命名冲突的命令并关闭工作区。导入只接受与当前 SDK 一致的脚本包，排除运行变量、缓存和依赖目录，不执行安装脚本。

### 刷新与界面

工作台首次打开、重连、重新获得焦点和手动刷新时，客户端重新读取目录与当前文件。变更通知不包含文件内容。最后一个订阅者离开时，宿主停止目录监听。编辑器按版本更新未修改的文件，并保留未保存的草稿。TypeScript 语言服务在只读编译线程中运行。

用户选择 **在 DSH 中打开** 时，客户端通过 `workspaces.create({path})` 和 `uiWorkspace.openWorkspace(workspaceId)` 打开原生工作区，沿用会话沙箱。

[应用按钮](../src/client/platform/native.tsx)使用 `sidebar.right.tab.files.actions` 和 `sidebar.right.tab.document.actions` 中的 `open-in-app` 组件。[文件菜单](../src/client/menus/register.ts)使用 `contextMenus` 和 `contextMenu.button`，导出使用 `fileActions`。预览和引用分别使用 `open-in-app.file` 和 `reference.file`，操作对象为打开菜单时的会话。旧版缺少 `reference.file` 时，确认会话绑定未变后调用输入框的 `addReferences` 或 `addFiles` 插入引用，保留原草稿。原生动作已禁用时不走回退。

[原生组件适配](../src/client/platform/native.tsx)优先使用宿主的终端图标和菜单搜索。旧版改用列表图标，在没有原生搜索框的菜单内补充搜索输入，供事件选择和调试筛选共用。

[客户端入口](../src/client/index.ts)注册 `sidebar.panellist` 和 `main`。[桌面布局](../src/client/styles/index.ts)使用 `data-window-drag`、`data-window-drag-exclude` 和 `--dsh-frame-top-clearance` 保留窗口拖动区域。禁用动画的样式仅作用于插件界面和弹窗。

## 通知与调试

[宿主接口](../src/host/api.ts)仅供所有者访问。POST 请求用于管理脚本工作区。三个 GET 事件流分别传递通知、调试日志和工作区变更信号。日志和通知不改变处理函数的返回值。

[会话通知](../src/host/diagnostics/notifications.ts)发往来源会话。项目和脚本工作区事件的全局通知带有 `script` 标记，不触发停用刷新。[客户端](../src/client/platform/notices.tsx)在 `shell.overlay` 显示通知。客户端未连接时，宿主暂存全局错误，不补发脚本通知。

[调试日志](../src/host/diagnostics/logs.ts)先发送完整记录，再分批推送新增内容。暂停只断开当前订阅，恢复时重新获取记录。日志容量、保存期限和清空范围见[调试日志与执行记录](../skills/event-scripts/references/user/debug.md)。

[筛选器](../src/client/debug/filters.tsx)按 ID 匹配记录。会话标题取自 `sessions.list` 的 `byId`，所属工作区依据 `workspaces.list` 中的 `sessionIds` 确定。查询仅订阅目录，不打开会话或根据路径前缀推断归属。历史日志保留已移除的绑定和会话 ID。

[调试界面](../src/client/debug/panel.tsx)支持五项可搜索的筛选条件、级别及多个关键词。候选项分批显示。列表行高为 30 像素，桌面布局在右侧显示详情，窄屏布局切换到详情页。执行记录最多保留 500 条，各 Hook 的第 95 百分位耗时取自最近 100 次调用。

## 专项验证

按改动范围选择最小验证。提交与推送检查见[开发流程](workflow.md)。测试只使用隔离目录和独立配置，不操作用户的脚本或会话。

| 范围 | 命令 |
| --- | --- |
| 技能文档与内部链接 | `node scripts/check.ts`；入口和工具改动需先构建，再用 `node --test --test-name-pattern="脚本任务拒绝" tests/host/workspace/studio.test.mjs` 验证受限读取 |
| 技能刷新、绑定一致性、验收、回收站及权限检查 | `node --test tests/host/workspace/studio.test.mjs` |
| 工作台布局与技能操作 | `npm run test:browser -- --layout --studio` |
| 脚本工程、调用故障、停用与恢复 | `node --test tests/host/runtime/*.test.mjs` |
| 顺序投递、拦截和媒体校验 | `node --test tests/host/delivery/*.test.mjs` |
| 事件来源和模型归属 | `node --test tests/host/events/*.test.mjs` |
| 文件、绑定和命令注册 | `node --test tests/host/workspace/*.test.mjs` |
| 文件菜单、实时日志和源码定位 | `npm run test:browser -- --debug-files` |
| DSH 工作区、会话联动与窄屏详情 | `npm run test:browser -- --debug-filters` |
| 绑定与运行状态截图 | `DSH_CAPTURE=1 npm run test:browser -- --hook-images` |
| 完整检查 | `npm run check`（类型、构建、宿主测试、模板与链接） |

[浏览器脚本](../scripts/browser.mjs) 使用临时 HOME、共享测试台缓存的 CLI 和[本地模型](../tests/browser/fixtures/model.mjs)。CLI 依次采用 `DSH_WEB_CLI`、测试台传入的 `DSH_CLI` 和 `dshTest.webVersions` 的上界，浏览器优先采用 `BROWSER_EXECUTABLE` 指定的可执行文件，否则使用 `DSH_BROWSER` 指定的通道。`--debug-filters` 搭配 `DSH_CAPTURE=1` 保存工作台与调试界面截图。验证实际安装包时，用 `npm pack --silent` 生成包并通过 `DSH_TEST_PACKAGE` 指定路径。发布需单独批准。

若 `dsh-plugin-tools` 0.1.0 为 `pnpm remove` 传入 pnpm 10.30.3 不接受的 `--ignore-scripts`，仅在该次兼容检查的临时 PATH 适配器中将 remove 的参数改为 `--config.ignore-scripts=true`，保留原退出码。独立浏览器流程用 `npm_config_ignore_scripts=true`。
