# 事件脚本插件开发文档

本文是本插件行为、实现约束和专项验证方法的唯一维护入口。行为变化时直接修订对应章节，不追加日期、提交号或开发日志。使用说明面向用户；兼容性表只列 DSH 版本、验证环境、范围和结果。

## Hook 执行契约

### 顺序与数据传递

[Runtime.run](../src/host/runtime.ts) 等待 `Store.ready`，按脚本工作区顺序、再按各自的 Hook 列表顺序串行调用。只运行工作区与 Hook 均已开启、事件类型匹配的项。工作区总开关不改动各 Hook 的开关。

每次事件以原始输入初始化 `current`。每个 Hook 在独立 Worker 中接收副本，宿主只在返回值通过校验后更新 `current`。会话、消息、附件和时间等来源信息以 DSH 为准。

| 事件 | 生效的返回内容 | 主动拦截 |
| --- | --- | --- |
| `input.enter` | 校验完整输入事件，只采用 `text` 和 `mode`（`queue` 或 `steer`） | `return null` 停止本次回车提交及后续 Hook |
| `prompt.beforeSend` | 校验事件类型和文本，只采用 `text`，保留附件 | `return null` 结束该条消息的 Hook 链并移除该消息，后续消息照常处理 |
| `prompt.afterSend` | 只读通知，忽略返回值 | 返回 `null` 也继续通知后续 Hook |

### 故障隔离

**一个 Hook 失败，只丢弃它对本次事件的修改。后续 Hook 继续接收上一次有效的输入。** 例如 A → B → C：A 成功改写，B 修改后失败，C 收到 A 的结果；若第一个 Hook 失败，下一个收到原始输入。失败处理不得用 `return null` 代替。

| 情况 | 开关与诊断 | 当前调用链 |
| --- | --- | --- |
| 入口或依赖缺失、编译失败、默认导出不是函数、参数签名不兼容 | 仅停用故障 Hook，记录编译诊断并提示错误 | 跳过该项，继续 |
| 模块加载或顶层初始化失败、Worker 异常退出、单次执行超过 15 秒、可改写事件返回值无效（含 `undefined`） | 仅停用故障 Hook，记录运行错误并提示错误 | 跳过该项，继续 |
| 处理函数内部抛错，或其返回的 Promise 被拒绝 | 记录运行错误和宿主日志，保持启用 | 跳过该项，继续 |
| 主动调用 `context.log.error()` 或 `context.ui.notify.error()` | 分别写日志或显示通知，不改变开关 | 处理函数继续执行，按实际返回值处理 |
| DSH 取消请求或插件卸载 | 终止当前任务，不因取消而停用 Hook | 结束本次执行，不再启动后续项 |

异常按**发生位置**分类。[执行器](../src/host/runner.ts) 只将 `await handler(event, ctx)` 抛出的异常回传为 `kind: exception`，宿主将其识别为 `HandlerException`。同一个 `TypeError` 出现在模块顶层属于加载失败，出现在处理函数内属于内部异常。加载、消息解析与返回值校验必须留在这个捕获范围之外。

### 校验、停用与恢复

1. **预检查**：DSH 启动、插件启用或脚本工作区开启时检查已开启的 Hook。绑定已有文件、单独重新启用 Hook 时检查对应入口。关闭中的工作区延至开启时检查。
2. **调用前**：[Store.prepare](../src/host/store.ts) 按入口、事件及依赖版本复用成功结果。无缓存或内容变化时，进入写队列再次核对绑定并复查。检查前后确认 Hook 仍启用且入口和事件未变，避免旧任务停用已改绑的 Hook。
3. **故障停用**：写入 `enabled: false` 和 `error`，清除该项校验缓存，将状态持久化到 `workspaces.json`。保留工作区开关、其他 Hook、脚本文件及绑定。调用中索引写入失败时记录宿主警告，当前进程仍保持停用。
4. **诊断**：调试页按 `compile` 或 `runtime` 记录原因。调用前检查与运行错误带触发会话 ID，启动和手动检查无会话。自动停用发出全局 `error` 通知并刷新 Hook 列表；批量编译失败时通知可合并，每项错误分别保留。
5. **恢复**：修复并保存后手动重新启用该 Hook。启用操作清除旧错误并触发复查；若复查失败，再次停用并写入新原因。仅保存脚本或重启插件不会自动打开已停用的 Hook。

[编译器](../src/host/compiler.ts) 在独立 Worker 中按工作区创建 TypeScript Program（单次检查限时 60 秒），只检查已保存的入口、静态可达模块和默认导出，不执行脚本。参数取自 [SDK 声明](../src/shared/hooks.d.ts) 对应处理函数的 `Parameters`，允许省略未使用的上下文参数。实际返回值由宿主校验。`typescript` 和 `@types/node` 是运行依赖。

## DSH 接入

- **回车**：[客户端适配](../src/client/host.ts) 在原生输入法、命令仲裁和引用序列化后包裹 `conversation.sendSession`。根据 `core.sendingAttempt.submission.source` 识别回车；字段缺失或点击发送时放行。卸载只恢复仍由本插件占用的方法。
- **发送前**：[发送阶段](../src/host/agent.ts) 使用 `agent/pre-step` 的原生 waterfall，保留后续决策，只处理实际取出的用户消息。整个首步被拦截时，rc.4 会停止驱动；在 `whenIdle()` 后通过可用的 `wakeDriver` 唤醒剩余用户队列，不重新提交消息。
- **发送后**：将 `session/event` 的 `user/message` 与 `agent/assistant-stream` 的首个 `start` 按会话、轮次、步骤和消息 ID 对应。同一条消息不因重试或工具续步重复通知。升级 DSH 时复核这些内部接入点。
- **构建与加载**：[构建脚本](../scripts/build.ts) 输出 Host ESM、独立 Worker ESM 和 Web IIFE。React 与 UI 组件由 DSH 模块加载器提供，CodeMirror、协议校验和路径助手随构建打包。
- **脚本环境**：[宿主入口](../src/index.ts) 每次调用使用新的 Worker 加载脚本，具有宿主用户权限。[运行时上下文](../src/host/runner.ts) 与 SDK 声明保持一致；仅在内容摘要匹配未修改的旧声明时自动升级，保留用户改动。

## 通知与调试

[宿主路由](../src/host/api.ts) 仅供所有者访问。POST 管理脚本工作区；两个 GET 事件流分别传递通知和调试日志。日志、通知消息不是处理函数的最终结果。

- [通知](../src/host/notifications.ts)：脚本通知绑定会话，[客户端](../src/client/notices.tsx) 在 `shell.overlay` 展示。全局错误可暂存至界面连接；没有客户端时不补发脚本通知。
- [调试流](../src/host/logs.ts)：`?stream=debug` 先发快照，再分批推送增量。内存保留最近 500 条，每条最多 4096 个字符。暂停只断开当前订阅，恢复时重取快照。清空作用于全部工作区。
- [调试筛选](../src/client/debug-filters.tsx)：脚本工作区限定 Hook，DSH 工作区限定会话。按 ID 匹配，标题取 `sessions.list` 快照的 `byId`，归属取 `workspaces.list` 快照中各项的 `sessionIds`。只订阅目录，不打开会话，不用路径前缀推断归属。保留历史记录中已移除的绑定和会话 ID。
- [调试界面](../src/client/debug.tsx)：五个下拉支持搜索和分批显示，可叠加级别及多个关键词。列表每行 30 像素，详情在右侧独立展示，窄屏切换到详情。筛选只影响显示，不改变执行范围。

## 工作台与文件

- **项目存储**：`dshPath('data', plugin)` 解析数据目录，工作区索引位于可编辑项目树外。新建入口放在 `src/hooks`；已有入口仅接受项目内常规 `.ts`、`.mts` 文件，排除声明文件。文本文件上限为 1 MiB。
- **文件与绑定**：[文件操作](../src/host/file-actions.ts) 校验工作区相对路径。工作区内移动入口或上级目录同步更新绑定，删除时移除相关绑定，索引写入失败则回滚移动。复制不复制绑定；移除绑定保留文件。已绑定入口不能直接跨工作区剪切。脚本剪贴板随 Studio 存活，不覆盖系统文本剪贴板。
- **宿主菜单**：[应用按钮](../src/client/native.tsx) 复用 `sidebar.right.tab.files.actions` 和 `sidebar.right.tab.document.actions` 的 `open-in-app` 组件。[文件菜单](../src/client/file-menu.ts) 使用 `contextMenus` 和 `contextMenu.button`，导出使用 `fileActions`。预览和引用委托 `open-in-app.file`、`reference.file`，使用打开菜单时的会话。
- **界面**：[客户端入口](../src/client/index.ts) 注册 `sidebar.panellist` 和 `main`。[桌面布局](../src/client/style.css) 使用 `data-window-drag`、`data-window-drag-exclude` 和 `--dsh-frame-top-clearance` 保留标题与安全区拖动。禁用动效的样式限于插件界面及其弹层。

## 专项验证

按改动范围选择最小验证。提交与推送检查见[开发流程](workflow.md)。测试只使用隔离目录和独立配置，不操作用户的脚本或会话。

| 范围 | 命令 |
| --- | --- |
| 调用故障与停用 | `node --test --test-name-pattern="调用保护" tests/host.test.mjs` |
| 顺序传递与主动拦截 | `node --test --test-name-pattern="顺序改写" tests/host.test.mjs` |
| 文件与绑定 | `node --test --test-name-pattern="文件操作：" tests/host.test.mjs` |
| 文件菜单、实时日志和源码定位 | `npm run test:browser -- --debug-files` |
| DSH 工作区、会话联动与窄屏详情 | `npm run test:browser -- --debug-filters` |
| 只更新绑定与启停实拍 | `DSH_CAPTURE=1 npm run test:browser -- --hook-images` |
| 完整检查 | `npm run check`（类型、构建、宿主测试、模板与链接） |

[浏览器脚本](../scripts/browser.mjs) 使用临时 HOME、共享测试台缓存的 CLI 和[本地模型](../scripts/model-fixture.mjs)。`DSH_WEB_CLI` 指定 CLI，`DSH_BROWSER` 指定浏览器通道。`--debug-filters` 搭配 `DSH_CAPTURE=1` 生成工作台与调试实拍。验证实际安装包时，用 `npm pack --silent` 生成包并通过 `DSH_TEST_PACKAGE` 指定路径。发布需单独批准。

若 `dsh-plugin-tools` 0.1.0 为 `pnpm remove` 传入 pnpm 10.30.3 不接受的 `--ignore-scripts`，仅在该次兼容检查的临时 PATH 适配器中将 remove 的参数改为 `--config.ignore-scripts=true`，保留原退出码。独立浏览器流程用 `npm_config_ignore_scripts=true`。
