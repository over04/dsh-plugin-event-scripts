# 管理工作区与 Hook

修改脚本前，先读共享 SDK，了解脚本结构。相对脚本工作区根目录的固定路径是 `../../node_modules/dsh-event-scripts/index.d.ts`。

用户没有指定工作区、Hook 名称、事件或入口时，先询问用户。以下命令在技能根目录运行。

## 工作区

```sh
node scripts/workspace.mjs --action list
node scripts/workspace.mjs --action create --workspace "日常"
node scripts/workspace.mjs --action rename --workspace "日常" --new-name "写作"
```

## Hook

```sh
node scripts/workspace.mjs --action add --workspace "写作" --hook "检查输入" --event input.enter --file check-input
node scripts/workspace.mjs --action bind --workspace "写作" --hook "记录响应" --event prompt.afterSend --file src/hooks/log.ts
node scripts/workspace.mjs --action edit --workspace "写作" --hook "检查输入" --new-name "提交检查" --event input.beforeSubmit
node scripts/workspace.mjs --action edit --workspace "写作" --hook "提交检查" --file src/hooks/submit.ts
node scripts/workspace.mjs --action edit --workspace "写作" --hook "提交检查" --enabled false
node scripts/workspace.mjs --action unbind --workspace "写作" --hook "记录响应"
```

`add` 新建文件，`bind` 绑定已有文件，`edit` 只修改指定字段，`unbind` 保留源文件。命令名用 `--command`，同名 Hook 用 `--hook-id` 定位。

修改脚本逻辑时，直接编辑 `root` 下的 `entry`。
