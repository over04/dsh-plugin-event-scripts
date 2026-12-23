# Hook 与脚本入口

在技能根目录运行以下命令。创建前，如果用户还没指定工作区、Hook 名称、事件或入口文件，先询问用户。

## 新建脚本

`add` 创建 `src/hooks/check-input.ts`，并绑定到回车事件。

```sh
node scripts/event-scripts.mjs \
  --action add \
  --workspace "写作" \
  --hook "检查输入" \
  --event input.enter \
  --file check-input
```

## 绑定已有文件

`bind` 使用已有文件，路径相对于脚本工作区根目录。

```sh
node scripts/event-scripts.mjs \
  --action bind \
  --workspace "写作" \
  --hook "记录响应" \
  --event prompt.afterSend \
  --file src/hooks/log.ts
```

## 修改 Hook

`--hook` 指定当前名称。同名时，用 `--hook-id` 代替 `--hook`。

### 改名

下面的命令只把「检查输入」改名为「提交检查」。

```sh
node scripts/event-scripts.mjs \
  --action edit \
  --workspace "写作" \
  --hook "检查输入" \
  --name "提交检查"
```

### 修改其他字段

`edit` 只修改传入的字段。脚本逻辑直接在入口文件中编辑。

| 参数 | 作用 | 示例 |
| --- | --- | --- |
| `--event` | 更换监听事件 | `--event input.beforeSubmit` |
| `--file` | 改用另一个已有入口 | `--file src/hooks/submit.ts` |
| `--enabled` | 停用或启用 Hook | `--enabled false` 或 `--enabled true` |

## 自定义斜杠命令

`--command` 只用于 `command.invoked`，填写命令名时省略 `/`。
下面的 Hook 启用后，在会话中输入 `/review` 就会调用它。

```sh
node scripts/event-scripts.mjs \
  --action add \
  --workspace "写作" \
  --hook "审阅文稿" \
  --event command.invoked \
  --command review \
  --file review
```

## 解除绑定

`unbind` 从工作区移除「记录响应」这个 Hook，保留 `src/hooks/log.ts`。

```sh
node scripts/event-scripts.mjs \
  --action unbind \
  --workspace "写作" \
  --hook "记录响应"
```
