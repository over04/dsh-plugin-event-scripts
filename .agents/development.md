# 开发

## 接入点（DSH 0.3.0-rc.4）

- [构建脚本](../scripts/build.ts)输出 Host ESM、独立 ESM Worker 和 Web IIFE。React、UI 基础组件从 DSH 模块加载器取；CodeMirror 6、协议校验和路径助手随构建打包。`npm ci` 后运行 `npm run check`。
- [客户端适配](../src/client/host.ts)在原生输入法、命令仲裁和引用序列化后包裹 `conversation.sendSession`，从该会话的 `core.sendingAttempt.submission.source` 识别回车。此内部字段缺失时放行。卸载只恢复仍由本插件占用的方法。原生 `sidebar.panellist` 和 `main` 注册见[客户端入口](../src/client/index.ts)。
- [桌面布局](../src/client/style.css)沿用 `data-window-drag`、`data-window-drag-exclude` 和 `--dsh-frame-top-clearance`。标题区承担窗口拖动，侧栏收起时标题上方的安全区也能拖动。
- [文件动作](../src/client/native.tsx)复用 `sidebar.right.tab.files.actions`（工作区）和 `sidebar.right.tab.document.actions`（单文件）的 `open-in-app` 组件。[文件菜单](../src/client/file-menu.ts)使用独立目标、`contextMenus` 与 `contextMenu.button`，导出原文使用 `fileActions`。仅预览和引用将脚本绝对路径交给捕获的会话，委托 rc.4 的 `open-in-app.file`、`reference.file` 原生菜单动作。
- [脚本上下文](../src/host/runner.ts)与[类型声明](../src/shared/hooks.d.ts)同步。Worker 区分日志、通知和最终结果；只有最终结果结束脚本。Connection 的 owner-only GET 以 SSE 推送通知，[客户端](../src/client/notices.tsx)在 `shell.overlay` 展示有会话绑定的脚本通知。编译通知独立于会话，启动期可暂存到首次连接。旧声明按原内容摘要升级，手改声明保持原样。
- [宿主](../src/index.ts)通过 DSH Connection 的 owner-only POST 路由管理项目。`dshPath('data', plugin)` 解析用户作品目录，索引 `workspaces.json` 位于可编辑项目树外。新建入口使用 `src/hooks`；已有入口限工作区内的常规 TypeScript 文本和 1 MiB 大小。Worker 逐次加载 TS 模块，超时或卸载时终止，拥有宿主用户权限。
- [编译检查](../src/host/compiler.ts)在独立 Worker 按工作区创建 TypeScript Program，检查入口、静态可达模块及默认函数导出，不运行脚本。`typescript` 与 `@types/node` 为运行依赖。工作区开关和 Hook 状态独立，旧索引默认开启；启动校验在 `Store.ready` 完成前执行，后续变更由写队列串行提交。
- 调用前按入口、事件及依赖版本复用检查结果，参数检查取自事件的 SDK 声明。Worker 将处理函数内部抛错单独回传，区别于入口、编译或返回契约故障。[调试流](../src/host/logs.ts)使用独立 owner-only SSE，最多保留 500 条内存日志，按需在[调试页](../src/client/debug.tsx)订阅。
- [调试筛选](../src/client/debug-filters.tsx)通过 `sessions.list.byId` 的展示标题和 `workspaces.list.items` 的 `sessionIds` 关联 DSH 工作区，只订阅目录，不打开会话。脚本工作区与 DSH 工作区独立，按各自 ID 过滤。调用前校验会传递触发会话 ID，启动和手动检查不绑定会话。
- [文件操作](../src/host/file-actions.ts)按工作区相对路径校验，移动和删除经同一写队列更新入口注册表。剪贴板随 Studio 存活，不覆盖系统文本剪贴板。
- [发送阶段](../src/host/agent.ts)使用 `agent/pre-step` 的原生 waterfall，保留后续决策，只对真实认领的用户消息替换文本。拦截整个首步时 rc.4 会停止驱动；通过可选 `wakeDriver` 在 `whenIdle()` 后仅唤醒剩余用户队列。`session/event` 的 `user/message` 与 `agent/assistant-stream` 的首个 `start` 按会话、轮次、步骤及消息 ID 对应，不重复通知重试。换 DSH 版本时需复核这些边界。

## 专项测试

1. `npm run check`：严格 TS 检查、构建、[Host 测试](../tests/host.test.mjs)、模板检查。生成的工作区也用 `tsc` 校验三个入口。
2. `dsh-plugin-tools compat run`：只声明 `0.3.0-rc.4`，版本两端相同。测试台 0.1.0 把 `--ignore-scripts` 同时传给 add 和 remove，pnpm 10.30.3 在 remove 阶段拒绝该选项。本机复核时用临时 PATH 适配器，仅在 remove 将它等价改写为 `--config.ignore-scripts=true`，保留退出码。未修改共享工具。独立浏览器测试用原版 pnpm，环境变量 `npm_config_ignore_scripts=true`，直接运行 remove。
3. `npm run test:browser`：使用共享测试台缓存的 CLI，或设置 `DSH_WEB_CLI` 指向目标版本的 `lib/bin.js`。默认 Google Chrome，`DSH_BROWSER` 可选 Playwright channel。脚本在临时 HOME 中安装插件、启动 DSH、使用[本地模型](../scripts/model-fixture.mjs)验证消息顺序、卸载并清理。`DSH_CAPTURE=1` 更新真实界面 WebP。覆盖范围是 Web 桌面宽度和窄屏模拟，不含 Electron 和物理手机。
4. `npm pack --silent` 后用 `DSH_TEST_PACKAGE=./dsh-plugin-event-scripts-0.0.1.tgz npm run test:browser` 验证实际安装包。发布需单独批准。
5. 只验证文件操作、故障停用和调试时，用 `node --test --test-name-pattern="调用保护|文件操作：" tests/host.test.mjs` 和 `npm run test:browser -- --debug-files`。
6. `npm run test:browser -- --debug-filters` 用真实会话验证五项调试筛选、30 像素单行和窄屏详情。加 `DSH_CAPTURE=1` 可更新工作台、调试、文件菜单等实拍。
7. `DSH_CAPTURE=1 npm run test:browser -- --hook-images` 仅拍摄 README 的「绑定」「启停」及窄屏开关。绑定图需选中已有脚本，启停图需展开筛选并显示不同的开关状态，其他流程不覆盖这三张图。
