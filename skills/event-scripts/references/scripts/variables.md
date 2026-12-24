# 共享变量与作用域

局部变量仅在单次调用中有效。`ctx.get_vars()` 管理跨调用保存的变量，重启后仍可读取。

## 变量作用域

相同命名空间和变量名下，作用域决定共享范围。

| 作用域 | 共享范围 |
| --- | --- |
| `session` | 同一会话中的所有 Hook，可跨脚本工作区。项目成员变更事件也可访问关联会话的变量 |
| `workspace` | 执行脚本的工作区内的所有 Hook 和会话 |
| `global` | 当前 DSH 配置下的所有脚本工作区和会话 |

不同用途的变量应使用独立的 `namespace`。多个 Hook 共享变量时，应从同一模块导入声明。

## 读写操作

| 变量类型 | 支持的方法 |
| --- | --- |
| 全部类型 | `get()`、`set()`、`exists()`、`reset()`、`compare_and_set()` |
| 数字 | `increment()`、`decrement()`、`set_if_greater()` |
| 布尔值 | `toggle()` |
| 数组 | `push()`、`clear()` |

读写操作须使用 `await`。并发更新计数时使用原子操作。`reset()` 删除已保存的值，后续读取返回声明的默认值。空数组须注明元素类型，例如 `[] as string[]`。

## 会话内的重复通知控制

`set_if_greater()` 仅在当前轮次编号大于已记录编号时更新变量。同一会话在同一轮内最多收到一次缓存告警。

```ts
import type { Handler, VariableSchema } from 'dsh-event-scripts'

const state = {
  namespace: 'usage-reminder',
  session: { warnedTurn: 0 },
} satisfies VariableSchema

const handler: Handler<'usage.stepRecorded'> = async (event, ctx) => {
  const cache = event.usage.cache
  if (cache.kind !== 'known' || cache.rate >= 0.9) return

  const { session } = ctx.get_vars(state)
  if (!await session.warnedTurn.set_if_greater(event.turn)) return
  ctx.get_client().notify('本轮缓存命中率低于 90%', { level: 'warning' })
}

export default handler
```

---

[技能目录](../../SKILL.md) · [缓存与压缩](usage.md) · [测试用例](../testing/cases.md) · [调试](../user/debug.md)
