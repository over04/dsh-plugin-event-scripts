# 脚本工作区

## 定位项目

在技能根目录运行：

```sh
node scripts/event-scripts.mjs \
  --action list
```

| 位置 | 用途 |
| --- | --- |
| `root` | 脚本工作区根目录 |
| `entry` | 脚本入口，相对于 `root` |
| `../../node_modules/dsh-event-scripts/index.d.ts` | 共享 SDK，相对于 `root` |

## 新建工作区

用户没有指定工作区时，先询问是使用已有工作区还是新建一个。

```sh
node scripts/event-scripts.mjs \
  --action create \
  --workspace "日常"
```

## 工作区改名

用 `--workspace` 指定当前名称，用 `--name` 指定新名称。

```sh
node scripts/event-scripts.mjs \
  --action rename \
  --workspace "日常" \
  --name "写作"
```
