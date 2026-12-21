# DSH 事件脚本

适用于 DSH Web 的 TypeScript 事件脚本插件。

[![DSH Web](https://img.shields.io/badge/%E5%B9%B3%E5%8F%B0-Web-2563eb)](#功能)
[![Git 安装](https://img.shields.io/badge/%E5%AE%89%E8%A3%85-Git-047857)](#git-安装)
[![DSH 0.3.0-rc.4](https://img.shields.io/badge/DSH-0.3.0--rc.4-6d28d9)](docs/compatibility.md)

## 功能

| 功能 | 说明与实拍 |
| :--- | :--- |
| **脚本工作区** | 左侧栏「事件脚本」集中管理多个独立的 TypeScript 项目，支持文件搜索、多标签编辑和快捷键保存。<br><a href="docs/screenshots/workbench.webp"><img src="docs/screenshots/workbench.webp" alt="脚本工作区实拍" width="300"></a> |
| **事件绑定** | 「编辑工作区 → 添加 Hook」将脚本绑定到指定事件，并生成对应的 TypeScript 入口文件。<br><a href="docs/screenshots/new-hook.webp"><img src="docs/screenshots/new-hook.webp" alt="事件绑定实拍" width="300"></a> |
| **脚本管理** | 支持按名称、事件和启用状态筛选 Hook，单独启停或修改绑定。移除绑定后保留脚本文件。<br><a href="docs/screenshots/manage.webp"><img src="docs/screenshots/manage.webp" alt="脚本管理实拍" width="300"></a> |
| **移动端** | 窄屏下工作区、文件树和编辑器按页切换，支持脚本编辑与 Hook 管理。<br><a href="docs/screenshots/mobile.webp"><img src="docs/screenshots/mobile.webp" alt="移动端编辑器实拍" width="145"></a> <a href="docs/screenshots/mobile-hooks.webp"><img src="docs/screenshots/mobile-hooks.webp" alt="移动端脚本管理实拍" width="145"></a> |

### 事件

| 事件 | 触发时机 |
| :--- | :--- |
| 用户输入回车 `input.enter` | 输入框通过回车提交时触发。 |
| 提示词发送前 `prompt.beforeSend` | 用户消息进入本次模型请求前触发。 |
| 提示词发送后 `prompt.afterSend` | 模型响应流开始时触发，同一条消息仅触发一次。 |

## Git 安装

```sh
dsh plugin --profile web add git+https://github.com/over04/dsh-plugin-event-scripts.git#dev
```

[兼容性报告](https://github.com/over04/dsh-plugin-event-scripts/blob/dev/docs/compatibility.md) · [插件图标](https://github.com/over04/dsh-plugin-event-scripts/blob/dev/docs/icon.svg) · [插件索引](https://github.com/over04/plugin-index)
