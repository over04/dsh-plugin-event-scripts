# 事件脚本插件开发文档

本文是本插件行为、实现约束和专项验证方法的唯一维护入口。行为变化时直接修订对应章节，不追加日期、提交号或开发日志。使用说明面向用户；兼容性表只列 DSH 版本、验证环境、范围和结果。

## Hook 执行契约

### 顺序与数据传递

[Runtime.run](../src/host/runtime/dispatch.ts) 等待 `Store.ready`，按脚本工作区顺序、再按各自的 Hook 列表顺序串行调用。只运行工作区与 Hook 均已开启、事件类型匹配的项。工作区总开关不改动各 Hook 的开关。

每次调用把上一项校验通过的事件传给下一项。执行环境为独立 Worker 中的 QuickJS 实例，宿主只采纳该事件允许修改的字段。会话、消息、附件及时间以宿主事实为准。

| 事件 | 生效的返回内容 | 主动拦截 |
| --- | --- | --- |
| `input.enter` | 校验完整输入事件，只采用 `text` 和 `mode`（`queue` 或 `steer`） | `return null` 停止本次回车提交及后续 Hook |
| `input.beforeSubmit` | 在回车或按钮提交时采纳 `text` 和 `mode`，保留提交标识 | `return null` 拦截，替换投递另需一次性确认 |
| `prompt.beforeSend` | 校验事件类型和文本，只采用 `text`，保留附件 | `return null` 结束该条消息的 Hook 链并移除该消息，后续消息照常处理 |
| `command.invoked` | 依绑定注册原生命令，使用原始参数与已准入附件 | `null` 完成；`{kind:'error', text}` 终止，不执行暂存发送 |
| 其余事件 | 只读，忽略返回值；按来源形成有序观察队列 | 观察者不参与拦截 |

### 故障隔离

**处理函数失败时，只丢弃它对本次事件的修改。后续 Hook 继续接收上一次有效的输入。** 例如 A → B → C：A 成功改写，B 修改后失败，C 收到 A 的结果；若第一个 Hook 失败，下一个收到原始输入。处理函数失败不得用 `return null` 代替。处理函数已经返回 `null` 后，替换投递失败仍然保留拦截决定。

| 情况 | 开关与诊断 | 当前调用链 |
| --- | --- | --- |
| 入口或依赖缺失、编译失败、默认导出不是函数、参数签名不兼容 | 仅停用故障 Hook，记录编译诊断并提示错误 | 跳过该项，继续 |
| 模块加载或顶层初始化失败、Worker 异常退出、单次执行超过 15 秒、可改写事件返回值无效（含 `undefined`） | 仅停用故障 Hook，记录运行错误并提示错误 | 跳过该项，继续 |
| 处理函数内部抛错，或其返回的 Promise 被拒绝 | 记录运行错误和宿主日志，保持启用 | 跳过该项，继续 |
| 替换消息校验、媒体准入或暂存失败 | 记录错误，向来源会话提示具体原因，保持启用 | 结束原链；输入框保留草稿，命令返回失败 |
| 主动调用 `ctx.get_run().log.error(text)` 或 `ctx.get_client().notify(text, {level:'error'})` | 分别写日志或显示通知，保持启用 | 处理函数继续执行 |
| DSH 取消请求或插件卸载 | 终止当前任务，不因取消而停用 Hook | 结束本次执行，不再启动后续项 |

异常按**发生位置**分类。[执行器](../src/host/isolation/runner.ts) 只将 `await handler(event, ctx)` 抛出的异常回传为 `kind: exception`，宿主将其识别为 `HandlerException`。同一个 `TypeError` 出现在模块顶层属于加载失败，出现在处理函数内属于内部异常。加载、消息解析与返回值校验必须留在这个捕获范围之外。

### 校验、停用与恢复

1. **预检查**：DSH 启动、插件启用或脚本工作区开启时检查已开启的 Hook。绑定已有文件、单独重新启用 Hook 时检查对应入口。关闭中的工作区延至开启时检查。
2. **调用前**：[Store.prepare](../src/host/workspace/store.ts) 按入口、事件及依赖版本复用成功结果。无缓存或内容变化时，进入写队列再次核对绑定并复查。检查前后确认 Hook 仍启用且入口和事件未变，避免旧任务停用已改绑的 Hook。
3. **故障停用**：写入 `enabled: false` 和 `error`，清除该项校验缓存，将状态持久化到 `workspaces.json`。保留工作区开关、其他 Hook、脚本文件及绑定。调用中索引写入失败时记录宿主警告，当前进程仍保持停用。
4. **诊断**：调试页按 `compile` 或 `runtime` 记录原因。调用前检查与运行错误带触发会话 ID，启动和手动检查无会话。自动停用发出全局 `error` 通知并刷新 Hook 列表；批量编译失败时通知可合并，每项错误分别保留。
5. **恢复**：修复并保存后手动重新启用该 Hook。启用操作清除旧错误并触发复查；若复查失败，再次停用并写入新原因。仅保存脚本或重启插件不会自动打开已停用的 Hook。

[编译器](../src/host/isolation/compiler.ts) 在独立 Worker 中按工作区创建 TypeScript Program（单次检查限时 60 秒），只检查已保存的入口、静态可达模块和默认导出，不执行脚本。参数取自 [SDK 声明](../src/shared/hooks.d.ts) 对应处理函数的 `Parameters`，允许省略未使用的上下文参数。实际返回值由宿主校验。脚本以 ES2022 标准库检查。运行依赖为 TypeScript 和 QuickJS。

## DSH 接入

- **输入**：[客户端适配](../src/client/platform/host.ts) 在原生输入仲裁和引用序列化后包裹 `conversation.sendSession`。读取 `sendingAttempt.submission.source`，回车触发 `input.enter`，点击触发 `input.sendClicked`，两者进入 `input.beforeSubmit`。未知来源放行。卸载只恢复仍由插件占用的方法。
- **发送前**：[发送阶段](../src/host/bridge/agent.ts) 使用 `agent/pre-step` 的原生 waterfall，保留后续决策，只处理实际取出的用户消息。整个首步被拦截时，rc.4 会停止驱动；[暂存投递](../src/host/delivery/deferred.ts)按会话串行等待 `whenIdle()`，前一条启动新驱动后再次等待。首步清空后，队列中剩余用户或脚本消息时通过 `wakeDriver` 唤醒，不重复提交。
- **发送后**：将 `session/event` 的 `user/message` 与 `agent/assistant-stream` 的首个 `start` 按会话、轮次、步骤和消息 ID 对应。同一条消息不因重试或工具续步重复通知。升级 DSH 时复核这些内部接入点。
- **观察事件**：[会话状态](../src/host/bridge/session-activity.ts)跨轮次跟踪用户驱动的 `running`、`idle` 与最近已知容量。混合批次逐条识别来源，只有真实用户消息触发消息观察。纯派生批次不创建观察链。
- **模型**：[模型目录](../src/host/platform/models.ts)按服务方及模型标识查询容量，未知为 `null`，目录变动后重新查询。[历史步骤](../src/host/platform/history.ts)按实际请求路由更新锁定模型，不改写先前步骤。
- **构建与加载**：[构建脚本](../scripts/build.ts) 输出 Host ESM、独立 Worker ESM 和 Web IIFE。React 与 UI 组件由 DSH 模块加载器提供，CodeMirror、协议校验和路径助手随构建打包。
- **脚本环境**：[沙箱入口](../src/sandbox/sdk.ts) 装配事件专属函数与领域对象。相对模块限制在脚本工作区，脚本通过[消息执行器](../src/host/runtime/execute.ts)读写受限资源。构建时将[领域声明](../src/shared/hooks.d.ts)合并成用户项目独立文件。
- **服务与项目**：[宿主平台层](../src/host/platform/catalogs.ts)读取命令描述和项目成员。项目按成员关系匹配，项目关闭事件只提供摘要。绑定、会话和项目各自维护状态与有时限的缓存。
- **投递**：[组装层](../src/host/delivery/materialize.ts)校验消息、原件和媒体；仅在返回 `null` 时接收发送意图。单次最多 8 条，文本合计 64 KiB。客户端草稿有上传回执时，原件交给 `prompt.beforeSend` 处理。
- **续发**：[队列](../src/host/delivery/queue.ts)为每条消息分配标识和独立来源。`after_success` 要求同一条消息已领取、写入、收到未中断回答且轮次正常结束，等驱动空闲再续发。派生输入和历史记录不重入用户处理链。去重保留最近一小时内的 8192 条记录，达到上限时淘汰最早记录。
- **事件映射**：[事件目录](../src/shared/events.ts)与[类型契约](../src/shared/contract/events.d.ts)同步维护。宿主桥接按来源分为代理、命令、项目和轮次；[命令注册](../src/host/workspace/registrations.ts)失败时停用对应绑定、保存原因并通知工作台，解决冲突后可手动重启该绑定。

## 通知与调试

[宿主路由](../src/host/api.ts) 仅供所有者访问。POST 管理脚本工作区；两个 GET 事件流分别传递通知和调试日志。日志、通知消息不是处理函数的最终结果。

- [通知](../src/host/diagnostics/notifications.ts)：脚本通知绑定会话，[客户端](../src/client/platform/notices.tsx) 在 `shell.overlay` 展示。全局错误可暂存至界面连接；没有客户端时不补发脚本通知。
- [调试流](../src/host/diagnostics/logs.ts)：`?stream=debug` 先发快照，再分批推送增量。内存保留最近 500 条，每条最多 4096 个字符。暂停只断开当前订阅，恢复时重取快照。清空作用于全部工作区。
- [调试筛选](../src/client/debug/filters.tsx)：脚本工作区限定 Hook，DSH 工作区限定会话。按 ID 匹配，标题取 `sessions.list` 快照的 `byId`，归属取 `workspaces.list` 快照中各项的 `sessionIds`。只订阅目录，不打开会话，不用路径前缀推断归属。保留历史记录中已移除的绑定和会话 ID。
- [调试界面](../src/client/debug/panel.tsx)：五个下拉支持搜索和分批显示，可叠加级别及多个关键词。列表每行 30 像素，详情在右侧独立展示，窄屏切换到详情。筛选只影响显示，不改变执行范围。

## 工作台与文件

- **项目存储**：`dshPath('data', plugin)` 解析数据目录，工作区索引位于可编辑项目树外。新建入口放在 `src/hooks`；已有入口仅接受项目内常规 `.ts`、`.mts` 文件，排除声明文件。文本文件上限为 1 MiB。
- **文件与绑定**：[文件操作](../src/host/workspace/file-actions.ts) 校验工作区相对路径。工作区内移动入口或上级目录同步更新绑定，删除后按实际移除的绑定逐项发布 `hook.unbound`，索引写入失败则回滚移动且不发布。复制不复制绑定；移除绑定保留文件。已绑定入口不能直接跨工作区剪切。脚本剪贴板随 Studio 存活，不覆盖系统文本剪贴板。
- **事件目录权限**：`ctx.get_run().hook.workspace` 表示脚本所在工作区；`ctx.get_workspace()` 表示工作区、绑定或编辑事件的目标。宿主只为本次调用授权这两个工作区的目录读取，持久状态仍归属执行绑定。
- **宿主菜单**：[应用按钮](../src/client/platform/native.tsx) 复用 `sidebar.right.tab.files.actions` 和 `sidebar.right.tab.document.actions` 的 `open-in-app` 组件。[文件菜单](../src/client/menus/register.ts) 使用 `contextMenus` 和 `contextMenu.button`，导出使用 `fileActions`。预览和引用委托 `open-in-app.file`、`reference.file`，使用打开菜单时的会话。
- **界面**：[客户端入口](../src/client/index.ts) 注册 `sidebar.panellist` 和 `main`。[桌面布局](../src/client/styles/index.ts) 使用 `data-window-drag`、`data-window-drag-exclude` 和 `--dsh-frame-top-clearance` 保留标题与安全区拖动。禁用动效的样式限于插件界面及其弹层。

## 专项验证

按改动范围选择最小验证。提交与推送检查见[开发流程](workflow.md)。测试只使用隔离目录和独立配置，不操作用户的脚本或会话。

| 范围 | 命令 |
| --- | --- |
| 调用故障与停用 | `node --test tests/host/runtime/failure.test.mjs` |
| 顺序投递、拦截和媒体准入 | `node --test tests/host/delivery/*.test.mjs` |
| 事件来源和模型归属 | `node --test tests/host/events/*.test.mjs` |
| 文件、绑定和命令注册 | `node --test tests/host/workspace/*.test.mjs` |
| 文件菜单、实时日志和源码定位 | `npm run test:browser -- --debug-files` |
| DSH 工作区、会话联动与窄屏详情 | `npm run test:browser -- --debug-filters` |
| 只更新绑定与启停实拍 | `DSH_CAPTURE=1 npm run test:browser -- --hook-images` |
| 完整检查 | `npm run check`（类型、构建、宿主测试、模板与链接） |

[浏览器脚本](../scripts/browser.mjs) 使用临时 HOME、共享测试台缓存的 CLI 和[本地模型](../tests/browser/fixtures/model.mjs)。`DSH_WEB_CLI` 指定 CLI，`DSH_BROWSER` 指定浏览器通道。`--debug-filters` 搭配 `DSH_CAPTURE=1` 生成工作台与调试实拍。验证实际安装包时，用 `npm pack --silent` 生成包并通过 `DSH_TEST_PACKAGE` 指定路径。发布需单独批准。

若 `dsh-plugin-tools` 0.1.0 为 `pnpm remove` 传入 pnpm 10.30.3 不接受的 `--ignore-scripts`，仅在该次兼容检查的临时 PATH 适配器中将 remove 的参数改为 `--config.ignore-scripts=true`，保留原退出码。独立浏览器流程用 `npm_config_ignore_scripts=true`。
