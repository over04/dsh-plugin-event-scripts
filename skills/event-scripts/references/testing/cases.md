# 模拟测试用例

## 用例结构

每条用例通过 `hook` 指定已勾选的入口，`event` 提供输入，`expect` 声明断言。单次最多执行 100 条用例。

### 普通输入与草稿拦截

项目首页的 `input.enter` 示例允许普通文本提交，并拦截以 `/draft ` 开头的草稿。

```json
[
  {
    "hook": "src/hooks/check-input.ts",
    "event": {
      "type": "input.enter",
      "text": "正常提交"
    },
    "expect": {
      "blocked": false,
      "text": "正常提交",
      "notifications": 0
    }
  },
  {
    "hook": "src/hooks/check-input.ts",
    "event": {
      "type": "input.enter",
      "text": "/draft 校对计划"
    },
    "expect": {
      "blocked": true,
      "notifications": 1,
      "log": "已拦截草稿"
    }
  }
]
```

## 断言字段

| `expect` 字段 | 判定条件 |
| --- | --- |
| `blocked` | 可拦截事件的返回值为 `null` 时取 `true` |
| `text` | 返回事件的文本与期望值完全相同 |
| `notifications` | 通知数量与期望值相同 |
| `log` | 至少一条日志包含指定文字 |
| `variable` | 以 `命名空间.变量名` 为键，核对本次访问过的变量值 |

## 用例来源

| 来源 | 使用方式 |
| --- | --- |
| 工作区文件 | 将用例数组保存到 `tests/events.json`。更新前须读取并保留已有用例 |
| 工作台 | 在 **试运行 → 事件序列 JSON** 中编辑数组，可保存为验收用例 |
| 工具参数 | `cases` 接受序列化后的 JSON 数组字符串，仅在本次调用中替代工作区文件 |

### 临时用例

```json
{
  "action": "test",
  "workspace": "写作",
  "cases": "[{\"hook\":\"src/hooks/check-input.ts\",\"event\":{\"text\":\"/draft A\"},\"expect\":{\"blocked\":true}}]"
}
```

## 连续事件

同一次调用按数组顺序执行，共享模拟变量。不同的 `event.sessionId` 用于验证会话之间的隔离。试运行记录返回值、投递计划、变量变化、日志和通知，不向实际会话发送消息。

---

[技能目录](../../SKILL.md) · [文件版本](../scripts/files.md) · [验收条件](verify.md) · [缓存与压缩](../scripts/usage.md)
