# 创建工作区与 Hook

使用用户指定的工作区、Hook 名称、事件和入口文件。信息不完整时，先向用户询问。

在技能根目录用 Node.js 24+ 运行：

```sh
# 查看工作区、脚本入口和 SDK 路径
node scripts/workspace.mjs --action list

# 新建工作区
node scripts/workspace.mjs --action create --workspace "日常"

# 创建 src/hooks/check-input.ts 并绑定回车事件
node scripts/workspace.mjs --action add --workspace "日常" --hook "检查输入" --event input.enter --file check-input

# 绑定已有文件
node scripts/workspace.mjs --action bind --workspace "日常" --hook "记录响应" --event prompt.afterSend --file src/hooks/log.ts
```

命令型 Hook 另加 `--command 命令名`，不带 `/`。

读取 `sdk` 指向的声明，查 `EventData`、`EventOf`、`Context` 和 `Handler`。直接编辑工作区 `root` 下的入口文件。文件变更会自动关闭该工作区；新增的索引记录在插件下次加载时生效。
