# 本地命令行

本页命令供用户手动执行。脚本模式下，Agent 通过 `event_scripts` 提交操作。

## 技能目录

本地命令行工具依赖运行中的插件宿主。命令的执行目录为 `SKILL.md` 所在目录。

### 工作区与事件查询

```sh
node scripts/event-scripts.mjs --help
node scripts/event-scripts.mjs --action list
node scripts/event-scripts.mjs --action events --search 用量
node scripts/event-scripts.mjs --action describe --event usage.requestRecorded
```

### 创建工作区与绑定入口

```sh
node scripts/event-scripts.mjs --action create --workspace 写作
node scripts/event-scripts.mjs --action add \
  --workspace 写作 --hook 检查输入 \
  --event input.enter --file check-input
```

### 诊断与验收

```sh
node scripts/event-scripts.mjs --action doctor --workspace 写作
node scripts/event-scripts.mjs --action verify --workspace 写作
node scripts/event-scripts.mjs --action status --workspace 写作
```

| `verify` 退出码 | 含义 |
| --- | --- |
| `0` | 验收通过 |
| `1` | 执行或验收失败 |
| `2` | 缺少测试或断言未覆盖全部勾选入口 |

未收到操作结果时，须先通过 `status` 核对状态，避免重复提交。

## 脚本工作区根目录

```sh
npm install
npm run check
npm run build
npm test
```

`npm run check` 校验类型和绑定声明。`npm run build` 将编译结果写入 `dist/`。`npm test` 构建项目并运行项目自带的 Node 测试。新工作区默认不含此类测试。

---

[技能目录](../../SKILL.md) · [工作区](../scripts/project.md) · [绑定](../scripts/hooks.md) · [验收条件](../testing/verify.md)
