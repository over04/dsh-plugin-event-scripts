# DSH 事件脚本

适用于 DSH Desktop 和 Web 的 TypeScript 事件脚本插件。

[![DSH Desktop 和 Web](https://img.shields.io/badge/%E5%B9%B3%E5%8F%B0-Desktop%20%2F%20Web-2563eb)](#功能)
[![Git 安装](https://img.shields.io/badge/%E5%AE%89%E8%A3%85-Git-047857)](#git-安装)
[![DSH 0.3.0-rc.4](https://img.shields.io/badge/DSH-0.3.0--rc.4-6d28d9)](docs/compatibility.md)

## 功能

| 功能 | 说明与实拍 |
| :--- | :--- |
| **脚本工作区** | 左侧栏「事件脚本」集中管理多个独立的 TypeScript 项目，支持文件搜索、多标签编辑和快捷键保存。<br><a href="docs/screenshots/workbench.webp"><img src="docs/screenshots/workbench.webp" alt="脚本工作区实拍" width="300"></a> |
| **事件绑定** | 「编辑工作区 → 添加 Hook」可创建新入口，或选择工作区内未绑定的 `.ts`、`.mts` 脚本。选择已有文件时保留原文。<br><a href="docs/screenshots/new-hook.webp"><img src="docs/screenshots/new-hook.webp" alt="事件绑定实拍" width="300"></a> |
| **脚本管理** | 列表和编辑面板都能开关整个工作区，关闭时保留每个 Hook 的开关状态。支持搜索、筛选和单独启停，移除绑定保留文件。<br><a href="docs/screenshots/manage.webp"><img src="docs/screenshots/manage.webp" alt="脚本管理实拍" width="300"></a> |
| **移动端** | 窄屏下工作区、文件树和编辑器按页切换，支持脚本编辑与 Hook 管理。<br><a href="docs/screenshots/mobile.webp"><img src="docs/screenshots/mobile.webp" alt="移动端编辑器实拍" width="145"></a> <a href="docs/screenshots/mobile-hooks.webp"><img src="docs/screenshots/mobile-hooks.webp" alt="移动端脚本管理实拍" width="145"></a> |

### 文件操作

「文件」栏顶部的应用按钮打开整个脚本工作区，编辑器右上角的按钮打开当前文件。可用应用由运行 DSH 的电脑提供。

右键文件、文件夹或文件树空白处可新建文件和文件夹。使用「剪切 / 复制 → 粘贴」移动或复制文件和目录，同名副本自动改名。工作区内移动入口会同步更新 Hook 绑定；删除前会提示受影响的绑定。

右键文件或编辑器标签，或点文件行尾的「…」，可以添加或编辑 Hook、复制名称与路径、定位、用应用打开、下载或在 Desktop 另存为。选中会话时，也可以在侧边栏或浮窗预览文件，或将文件引用添加到对话草稿。

### 自动编译

DSH 启动、插件启用或工作区开启时，自动检查已开启工作区中启用的 Hook。绑定已有文件或重新启用 Hook 时也会检查。编译只读已保存的脚本，不执行脚本。失败的 Hook 会单独停用，顶部显示通知，具体错误保留在 Hook 列表中。修复并保存后，重新打开该 Hook 即可复查。

调用前会复查已变化的入口、依赖和事件签名。编译失败、参数不匹配、入口加载失败或返回值不符合约定时，该 Hook 自动停用并提示错误，后续 Hook 继续处理。处理函数内部抛出的异常只记日志，保留启用状态。

### 调试

打开「事件脚本 → 调试」，查看 `context.log.info("hello")`、警告、错误及编译诊断。可按工作区、Hook、事件、级别和关键词组合筛选，点击日志展开，使用行尾按钮复制日志或打开脚本。右键已绑定的入口可直接「查看 Hook 日志」。

调试页保留本次插件运行期间最近 500 条记录。暂停只暂停界面更新，继续时补齐近期日志。清空作用于所有工作区。

### 事件

| 事件 | 触发时机 |
| :--- | :--- |
| 用户输入回车 `input.enter` | 输入框通过回车提交时触发。 |
| 提示词发送前 `prompt.beforeSend` | 用户消息进入本次模型请求前触发。 |
| 提示词发送后 `prompt.afterSend` | 模型响应流开始时触发，同一条消息仅触发一次。 |

### 脚本上下文 `ctx`

三类事件都支持 `handler(event, ctx)`，原来的单参数写法仍可用。编辑器中输入 `ctx.` 可逐层查看补全。以下示例只在回车提交时拦截 `/draft` 开头的草稿：

```ts
import type { InputEnterHandler } from 'dsh-event-scripts'

const handler: InputEnterHandler = async (event, ctx) => {
  if (event.text.startsWith('/draft ')) {
    ctx.ui.notify.info('草稿已拦截，未发送')
    return null
  }
  return event
}

export default handler
```

| 分类 | 接口 |
| --- | --- |
| 顶部通知 | `ctx.ui.notify.info`、`success`、`warning`、`error`，参数为消息和可选停留毫秒数（500–10000）。 |
| 调试日志 | `ctx.log.info`、`warn`、`error` 同时写入「调试」和宿主日志，自动附加工作区与 Hook 名称。 |
| 当前脚本 | `ctx.hook.id`、`name`、`entry`（相对入口路径）。 |
| 脚本工作区 | `ctx.workspace.id`、`name`、`root`（绝对路径）。 |
| 工作区文件 | `await ctx.workspace.files.list()` 返回文件和目录；`await ctx.workspace.files.readText('src/utils/prompt.md')` 读取已保存的 UTF-8 文本（最多 1 MiB）。 |

`input.enter` 和 `prompt.beforeSend` 返回事件继续，返回 `null` 拦截。`prompt.afterSend` 只读，无需返回事件。

## Git 安装

```sh
dsh plugin --profile web add git+https://github.com/over04/dsh-plugin-event-scripts.git#dev
```

[兼容性报告](https://github.com/over04/dsh-plugin-event-scripts/blob/dev/docs/compatibility.md) · [插件图标](https://github.com/over04/dsh-plugin-event-scripts/blob/dev/docs/icon.svg) · [插件索引](https://github.com/over04/plugin-index)
