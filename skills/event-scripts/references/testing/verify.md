# 验收条件与运行状态

## 操作范围

| 操作 | 检查内容 |
| --- | --- |
| `doctor` | 工作区配置、绑定、SDK 和入口文件 |
| `check`、`compile` | 入口、依赖、类型和打包结果 |
| `test` | 隔离环境中的模块加载和模拟用例 |
| `verify` | 配置检查、编译、加载、用例断言和最终版本核对 |
| `status` | 源码版本、已验证版本、运行版本和开关状态 |

## 验收结果

验收以最后一次保存的文件为准。`verify` 已包含编译和试运行，同一版本无须另行重复执行。

```json
{"action":"verify","workspace":"写作"}
```

| `status` 返回值 | 含义 |
| --- | --- |
| `passed` | 所有已勾选的入口均有断言，且全部通过 |
| `untested` | 缺少断言或存在未覆盖的入口，具体路径见 `omitted` |
| `failed` | 验收失败，`issues` 提供错误码、入口和可用的行列信息 |

## 版本与开关

```json
{"action":"status","workspace":"写作"}
```

| 判定项 | 条件 |
| --- | --- |
| 本次验收有效 | `verify` 返回 `passed`，其 `revision` 与 `status` 返回的 `source`、`verified` 一致 |
| 目标 Hook 正在运行当前版本 | `workspace.enabled` 为 `true`，`active` 与 `source` 一致，目标 Hook 已勾选且未因错误停用 |
| 工作区尚未开启 | `workspace.enabled` 为 `false` |
| 运行版本与源码不一致 | 工作区已开启，但 `active` 与 `source` 不同。应用当前源码须由用户关闭后重新开启 |

---

[技能目录](../../SKILL.md) · [测试用例](cases.md) · [故障处理](diagnose.md) · [工作台](../user/workbench.md)
