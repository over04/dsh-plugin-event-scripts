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
3. 把下方代码写入入口，按 **⌘S / Ctrl+S** 保存。脚本执行时读取已保存的内容。
4. 回到会话，输入 `/draft 校对计划` 并按回车。草稿会留在输入框，顶部提示「草稿已保留」。切到「调试」可看到「收到回车输入」和「已拦截草稿，未发送」。

```ts
import type { InputEnterHandler } from 'dsh-event-scripts'

const handler: InputEnterHandler = async (event, context) => {
  context.log.info('收到回车输入')
  if (event.text.startsWith('/draft ')) {
    context.log.warn('已拦截草稿，未发送')
    context.ui.notify.info('草稿已保留')
    return null
  }
  context.log.info('输入检查通过')
  return event
}

export default handler
```

## 调试日志

**脚本工作区**是存放 TypeScript 文件和 Hook 的项目；**DSH 工作区**是侧栏里管理会话的工作区。两者分别回答「哪个脚本运行了」和「哪次对话触发了它」。调试筛选只影响显示。

- **从会话查脚本**：选择 DSH 工作区，会话下拉只列出该工作区的会话。可搜会话标题或完整 ID，也可用 ID 的一部分区分同名会话。
- **从脚本查调用**：选择脚本工作区后，Hook 下拉只列出该项目的绑定。也可右键工作区选「查看工作区日志」，或从入口文件、Hook 的「…」选「查看 Hook 日志」。
- **组合筛选**：五个下拉都能直接输入搜索，支持名称及标识，Hook 还可搜入口路径。事件可以搜 `回车` 或 `input.enter`。顶部可选信息、警告、错误；搜索框用空格分隔多个词，结果需要同时包含这些词。点「重置筛选」恢复全部记录。
- **查看详情**：点击单行日志，查看时间、消息、脚本路径、事件、DSH 工作区与会话 ID。点击 Hook 或会话名称可继续筛选；点击入口路径打开源码。右上角可复制日志、关闭详情。
- **没有会话时**：启动或手动检查产生的诊断可选「无会话」。调用前发现的编译问题会关联触发会话。无法从当前 DSH 目录找到归属的会话列在「未归属工作区」下。

调试页保留本次插件运行期间最近 **500 条**记录，每条最多 4096 个字符。暂停只停止界面更新，继续时重新读取近期记录。**清空**会清除所有脚本工作区的调试记录，包括被筛选隐藏的记录。

## 事件与返回值

| 事件 | 触发时机与可修改的内容 |
| :--- | :--- |
| 用户输入回车 `input.enter` | 在输入框按回车提交时触发；点击发送按钮跳过此事件。可修改 `text` 和 `mode`（`queue` 排队、`steer` 插话），`attachmentCount` 为附件数量。 |
| 提示词发送前 `prompt.beforeSend` | DSH 实际取出用户消息、准备交给模型时触发。可修改 `text`，附件保留。 |
| 提示词发送后 `prompt.afterSend` | 模型响应流开始时触发，同一条消息只通知一次。事件只读，无需返回值。 |

所有事件都有 `type`、`text`、`sessionId`、`timestamp`。两种提示词事件另有 `messageId`、`turn` 和 `step`。入口默认导出异步处理函数，可使用 `InputEnterHandler`、`PromptBeforeSendHandler`、`PromptAfterSendHandler` 标注类型。

前两种事件按工作区和 Hook 列表顺序处理。`return event` 将结果交给下一个 Hook；`return null` 拦截本条消息并结束本次处理。只用 `event` 的脚本可以省略第二个参数。

## 脚本上下文

处理函数的第二个参数是 `context`，也可以写成 `ctx`。

| 用途 | 接口 |
| :--- | :--- |
| 调试日志 | `context.log.info`、`warn`、`error` 接收一段文字，同时写入调试页和宿主日志。 |
| 顶部通知 | `context.ui.notify.info`、`success`、`warning`、`error` 接收消息和可选的停留毫秒数（500–10000）。 |
| 当前 Hook | `context.hook.id`、`name`、`entry`（相对入口路径）。 |
| 脚本工作区 | `context.workspace.id`、`name`、`root`（项目绝对路径）。 |
| 项目文件 | `await context.workspace.files.list()` 列出文件和目录；`await context.workspace.files.readText('src/utils/prompt.md')` 读取已保存的 UTF-8 文本，单文件最大 1 MiB。 |

## 文件管理

- 右键文件、文件夹或文件树空白处新建文件和目录。可从「添加 Hook → 选择文件」绑定未使用的 `.ts`、`.mts` 入口，声明文件除外。
- **复制**只复制文件内容，不复制绑定；重名时生成「副本」。**剪切 → 粘贴**在同一脚本工作区移动文件或目录时会更新相关入口路径。跨工作区移动已绑定入口，需先移除绑定。
- **移除绑定**保留脚本；**删除**会删除文件或目录，并移除受影响的绑定。确认框会列出相关 Hook。
- 右键文件或标签可复制名称与路径、定位、用外部应用打开或下载；支持另存为的客户端还会显示「另存为」。选中会话后，可在侧边栏或浮窗预览，或将文件引用添加到对话草稿。
- 「文件」栏顶部的应用按钮打开整个脚本工作区，编辑器右上角的按钮打开当前文件。可用应用由运行 DSH 的电脑提供。

## 错误处理

启动 DSH、启用插件或开启脚本工作区时，插件会检查已启用的 Hook。绑定已有入口和重新启用 Hook 时也会检查。预检查只编译已保存的代码，不执行脚本；调用前会复查发生变化的入口、依赖和参数签名。

| 情况 | 处理方式 |
| :--- | :--- |
| 入口缺失、加载或编译失败、参数不匹配、执行超时（15 秒）、返回值不符合约定 | 立即停用并保存该 Hook 的关闭状态，顶部提示错误。Hook 列表保留原因，调试页可查看诊断。其他 Hook 继续处理。 |
| 处理函数内部 `throw` 或异步抛错 | 在调试页记录运行错误，保留启用状态。后续 Hook 使用上一次有效的输入。 |
| 脚本调用 `context.log.error()` 或 `context.ui.notify.error()` | 分别记录错误或显示提示，脚本仍可继续运行。 |

修复入口或依赖并保存后，在「编辑工作区」重新打开该 Hook 的开关即可复查。

[兼容性报告](docs/compatibility.md) · [插件图标](docs/icon.svg) · [插件索引](https://github.com/over04/plugin-index)
