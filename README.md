# <img src="docs/icon.svg" width="34" height="34" alt=""> DSH 事件脚本

[![DSH Desktop 和 Web](https://img.shields.io/badge/%E5%B9%B3%E5%8F%B0-Desktop%20%2F%20Web-2563eb)](#功能)
[![Git 安装](https://img.shields.io/badge/%E5%AE%89%E8%A3%85-Git-047857)](#git-安装)
[![DSH >=0.2.2-rc.5 <=0.4.0-alpha.1](https://img.shields.io/badge/DSH-%3E%3D0.2.2--rc.5%20%3C%3D0.4.0--alpha.1-6d28d9)](docs/compatibility.md)

DSH 事件脚本支持在 Desktop 和 Web 中使用 TypeScript 处理输入、消息和模型用量事件。工作台提供脚本编辑、模拟测试、验收和运行记录查询功能。

[安装](#git-安装) · [使用示例](#使用示例) · [界面](#功能) · [脚本开发](#编写脚本) · [故障处理](#错误处理)

## Git 安装

安装命令使用 [dev 分支](https://github.com/over04/dsh-plugin-event-scripts/tree/dev)，目标配置为 DSH Web 的 `web`。其他配置使用对应的 `--profile` 参数。

```sh
dsh plugin --profile web add git+https://github.com/over04/dsh-plugin-event-scripts.git#dev
```

## 使用示例

### 通过 Agent 创建缓存告警脚本

`/event-scripts` 启动脚本模式。该模式下的操作权限和开发要求见[技能说明](skills/event-scripts/SKILL.md)。

```text
/event-scripts 新建工作区「缓存告警」，创建 Hook「请求监控」，文件名 cache-watch。
监听 usage.requestRecorded，统计普通请求、重试和压缩。
缓存命中率低于 85% 时立即告警，跳过用量未知的请求。
验收用例覆盖 84%、85% 和未知值。验收后保持工作区关闭。
```

工作台自动显示新增的工作区和入口。用户单独发送 `/event-scripts 退出` 可返回普通模式。

### 通过工作台创建草稿拦截脚本

1. 在 **事件脚本 → 工作台** 中创建工作区 `写作`。
2. 在 **编辑工作区 → 添加 Hook** 中填写名称 `检查输入`，选择事件 `input.enter`，新建文件 `check-input`。
3. 将处理函数写入入口文件，按 **⌘S / Ctrl+S** 保存。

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

4. 将[草稿拦截用例](skills/event-scripts/references/testing/cases.md)中的数组粘贴到 **试运行 → 事件序列 JSON**，保存用例后执行 **完整验收**。
5. 验收通过后打开工作区总开关。在会话中输入 `/draft 校对计划` 并按回车。输入框保留草稿，界面显示「草稿已保留」。

`input.enter` 仅处理回车提交。同时处理回车和发送按钮时，绑定事件、`Handler` 类型及用例的 `event.type` 均须改为 `input.beforeSubmit`。

## 功能

<details>
<summary>桌面与窄屏界面截图</summary>

| 功能 | 操作与界面 |
| --- | --- |
| **工作台** | 在同一工作区内切换文件、编辑源码和查看类型提示。<br><a href="docs/screenshots/workbench.webp"><img src="docs/screenshots/workbench.webp" alt="工作台中的脚本工作区、文件树和 TypeScript 编辑器" width="400"></a> |
| **调试** | 选中日志后显示消息、来源会话和脚本入口。<br><a href="docs/screenshots/debug.webp"><img src="docs/screenshots/debug.webp" alt="按工作区和会话筛选草稿拦截记录" width="440"></a> |
| **筛选** | 支持按名称、事件标识及会话 ID 筛选。<br><a href="docs/screenshots/filters.webp"><img src="docs/screenshots/filters.webp" alt="按中文名称或事件标识搜索事件" width="230"></a> |
| **绑定** | 已有文件可直接绑定，文件内容保持不变。<br><a href="docs/screenshots/bind-existing.webp"><img src="docs/screenshots/bind-existing.webp" alt="绑定搜索结果中的 check-input.ts" width="285"></a> |
| **运行状态** | 工作区总开关与各 Hook 的勾选状态相互独立。<br><a href="docs/screenshots/hook-switches.webp"><img src="docs/screenshots/hook-switches.webp" alt="工作区已开启，筛选栏展开，记录响应关闭，整理提示词和检查输入开启" width="310"></a> |
| **文件** | 文件菜单提供剪切、复制、粘贴、删除和日志查询。<br><a href="docs/screenshots/files.webp"><img src="docs/screenshots/files.webp" alt="已绑定入口的文件菜单与查看 Hook 日志操作" width="154"></a> |
| **窄屏** | 工作区、文件、编辑器和日志详情分屏显示。<br><a href="docs/screenshots/mobile.webp"><img src="docs/screenshots/mobile.webp" alt="窄屏编辑器" width="111"></a> <a href="docs/screenshots/mobile-debug.webp"><img src="docs/screenshots/mobile-debug.webp" alt="窄屏调试列表" width="111"></a> <a href="docs/screenshots/mobile-hook-switches.webp"><img src="docs/screenshots/mobile-hook-switches.webp" alt="窄屏关闭工作区后，三个 Hook 仍保留各自的开关状态" width="132"></a> |

</details>

## 工作区与交付验收

| 操作 | 说明 |
| --- | --- |
| 刷新工作区和脚本 | 重新读取目录和文件，保留未保存的草稿。详见[文件版本与冲突处理](skills/event-scripts/references/scripts/files.md) |
| 检查 | 诊断入口、绑定、依赖和编译错误 |
| 完整验收 | 编译并隔离加载已勾选的入口，执行测试断言，核对最终版本。详见[验收条件](skills/event-scripts/references/testing/verify.md) |
| 开启工作区 | 由用户启用已确认的构建。后续首次文件变更会关闭工作区 |

## 编写脚本

每个脚本工作区是独立的 Node.js 24+ 项目。入口文件位于 `src/hooks`，公共模块位于 `src/utils`，验收用例位于 `tests/events.json`。

选择 **在 DSH 中打开** 后，DSH 为脚本目录创建或打开原生工作区。内置编辑器支持类型提示、F12 定义跳转和 Alt+Shift+F 格式化。VS Code 从父目录解析共享 SDK。

| 开发任务 | 参考文档 |
| --- | --- |
| 项目管理 | [工作区操作](skills/event-scripts/references/scripts/project.md) · [Hook 绑定](skills/event-scripts/references/scripts/hooks.md) · [命令行与本地测试](skills/event-scripts/references/user/cli.md) |
| 缓存监控 | [请求、重试与压缩](skills/event-scripts/references/scripts/usage.md) · [会话内的重复通知控制](skills/event-scripts/references/scripts/variables.md) |
| 参数管理 | [静态参数与生效范围](skills/event-scripts/references/scripts/config.md) |
| 消息处理 | [命令、顺序投递与附件](skills/event-scripts/references/scripts/delivery.md) |

### 事件与返回值

[事件类型与返回值](skills/event-scripts/references/scripts/events.md)列出回车、按钮提交、提示词和命令事件的处理规则。各事件的字段定义见[事件声明](src/shared/contract/events.d.ts)。

### 脚本上下文

`ctx` 可访问的资源由绑定事件决定。[SDK 与脚本入口](skills/event-scripts/references/scripts/context.md)说明各方法的用途。脚本在独立的 Node.js 子进程中执行，工作区文件通过 `ctx.get_run().hook.workspace.root` 读取。

### 文件管理

移动文件、解除绑定、删除或恢复工作区以及跨设备迁移的规则见[工作台与工作区管理](skills/event-scripts/references/user/workbench.md)。

## 调试日志

调试页支持按脚本或来源会话查询。[执行记录](skills/event-scripts/references/user/debug.md)列出同一次提交中各 Hook 的处理结果。

## 错误处理

| 情况 | 宿主行为 |
| --- | --- |
| 入口缺失、编译失败或参数签名不符 | 工作区保持关闭，保留各 Hook 的勾选状态 |
| 加载失败、执行超过 15 秒或返回值不符合约定 | 停用故障 Hook，保留错误记录，继续执行其他 Hook |
| 处理函数抛出异常 | 后续 Hook 接收上一次有效输入。默认保持启用，达到用户设置的连续失败次数后停用 |
| 替换投递失败 | 保留原始草稿并提示失败原因，原文不发送给模型 |
| 命令重名 | 保留原生命令，停用冲突绑定 |
| 脚本主动记录错误或显示错误通知 | 处理函数继续执行 |

[错误码与修复方法](skills/event-scripts/references/testing/diagnose.md) · [开发说明](.agents/development.md)

---

[兼容性报告](docs/compatibility.md) · [插件图标](docs/icon.svg) · [插件索引](https://github.com/over04/plugin-index)
