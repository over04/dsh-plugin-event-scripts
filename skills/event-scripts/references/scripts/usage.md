# 请求用量与缓存命中率

## 用量统计范围

| 事件 | 统计对象 |
| --- | --- |
| `usage.requestRecorded` | 单次有用量记录的请求。`kind` 分别以 `normal`、`retry` 和 `compaction` 表示普通请求、重试和压缩 |
| `usage.stepRecorded` | 同一步骤内的所有模型请求尝试，不含压缩 |
| `usage.turnSummed` | 同一轮次内的所有步骤。`partial` 表示统计数据不完整 |
| `usage.compactionRecorded` | 单次压缩请求，包含压缩标识和相关计数 |

同一次压缩在 `usage.requestRecorded` 与 `usage.compactionRecorded` 中使用相同的 `requestId`。同时统计两类事件时，按该标识排除重复记录。

压缩可以发生在轮次之外。`compaction.started`、`compaction.completed`、`compaction.failed` 和 `compaction.cancelled` 分别表示开始、完成、失败和取消。

## 相邻请求的命中率比较

同一会话中，缓存命中率低于 85% 或较上一次有效值下降超过 5 个百分点时发送一次告警。用量未知的请求不更新历史值。

```ts
import type { Handler } from 'dsh-event-scripts'

const handler: Handler<'usage.requestRecorded'> = async (event, ctx) => {
  const cache = event.usage.cache
  if (cache.kind !== 'known') return

  const { session } = ctx.get_vars({
    namespace: 'cache-watch', session: { lastRate: -1 },
  })
  const last = await session.lastRate.get()
  await session.lastRate.set(cache.rate)

  const below = cache.rate < 0.85
  const dropped = last >= 0 && (last - cache.rate) * 100 > 5 + 1e-10
  if (!below && !dropped) return
  const rate = (cache.rate * 100).toFixed(2)
  ctx.get_client().notify(`缓存命中率 ${rate}%`, { level: 'warning' })
}

export default handler
```

阈值判断使用原始值，显示时才四舍五入。代码中的 `1e-10` 用于排除浮点计算误差。

| 上一次命中率 | 当前命中率 | 降幅 | 结果 |
| --- | --- | --- | --- |
| 95% | 90% | 5 个百分点 | 不告警 |
| 95% | 89.96% | 5.04 个百分点 | 告警 |

---

[技能目录](../../SKILL.md) · [配置](config.md) · [测试用例](../testing/cases.md)
