# 脚本参数与生效范围

## 参数声明

入口文件导出的 `config` 定义工作台可编辑的参数。`ctx.get_config()` 返回已确认的参数值。运行期间产生的计数和历史值由共享变量保存。

| 声明项 | 约束 |
| --- | --- |
| 参数名 | 以英文字母开头，后续可包含字母、数字和下划线 |
| `type` | 支持 `number`、`boolean` 和 `string` |
| `title` | 工作台显示的参数名称 |
| `default` | 默认值的类型须与 `type` 一致 |
| `min`、`max`、`unit` | 数字参数的可选下限、上限和单位 |

`config` 须采用静态对象字面量。编译器只读取声明，不执行函数或计算动态属性。

## 缓存告警参数

```ts
import type { Handler } from 'dsh-event-scripts'

export const config = {
  threshold: {
    type: 'number', title: '最低命中率', default: 85,
    min: 0, max: 100, unit: '%',
  },
  notify: { type: 'boolean', title: '显示警告', default: true },
} as const

const handler: Handler<'usage.requestRecorded'> = async (event, ctx) => {
  const { threshold, notify } = ctx.get_config()
  const cache = event.usage.cache
  if (!notify || cache.kind !== 'known') return
  if (cache.rate < Number(threshold) / 100) {
    ctx.get_client().notify(`命中率低于 ${threshold}%`, { level: 'warning' })
  }
}

export default handler
```

## 工作台设置

**工具箱 → 配置** 按 Hook 管理参数。生效范围可按会话、工作区、预设、模型服务方和模型限定。空列表表示不限制该项。其他选项包括排除子代理、仅处理用户发起的请求和设置连续失败次数上限。

保存配置后，工作区暂停运行。重新检查通过后由用户开启。

---

[技能目录](../../SKILL.md) · [变量](variables.md) · [缓存与压缩](usage.md) · [验收条件](../testing/verify.md)
