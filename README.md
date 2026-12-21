# 事件脚本

在 DSH 中为回车提交、提示词发送前后添加 TypeScript 脚本。

## 安装 · [DSH Web 0.3.0-rc.4](docs/compatibility.md)

在安装包所在目录运行：

```sh
dsh plugin --profile web add "$PWD/dsh-plugin-event-scripts-0.0.1.tgz" --ignore-scripts
dsh web
```

## 使用

| 左栏 → 事件脚本 | 截图 |
| --- | --- |
| 点「工作区」旁的 **＋** 创建工作区。 | [<img src="docs/screenshots/workbench.webp" alt="脚本工作台" width="150">](docs/screenshots/workbench.webp) |
| 点 **⋯ → 编辑工作区 → 添加 Hook**，选择事件，填写名称和文件名。 | [<img src="docs/screenshots/new-hook.webp" alt="添加 Hook" width="120">](docs/screenshots/new-hook.webp) |
| 点 Hook 名称编辑脚本，按 `⌘S` 或 `Ctrl+S` 保存。用列表开关启停。 | [<img src="docs/screenshots/manage.webp" alt="管理 Hook" width="150">](docs/screenshots/manage.webp) |
