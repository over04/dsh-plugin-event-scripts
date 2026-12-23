# 文件创建

插件启动时读取 `projects.json`，运行中会回写内存里的索引。新增登记前请用户暂时停用插件，完成后重新启用。仅修改已有脚本无需停用插件。

## 新建工作区

1. 在数据目录读取 `projects.json`（首次不存在时用空数组），核对名称，用 `crypto.randomUUID()` 生成工作区 ID。
2. 在 `workspaces/<id>/` 下创建 `src/hooks/`、`src/utils/`、`sdk/`。用技能自带的 [项目模板](../assets/package.json.txt) 和 [编译配置](../assets/tsconfig.json.txt) 写入 `package.json`、`tsconfig.json`，将 `<id>` 替换为工作区 ID。
3. 按 [绑定模板](../assets/bindings.d.ts.txt) 创建 `sdk/bindings.d.ts`。在 `.npmrc` 写入 `cache=.npm-cache`，在 `.gitignore` 分行写入 `node_modules/`、`dist/`、`.npm-cache/`。
4. 向索引数组追加 `{"id":"<id>","name":"<工作区名>","enabled":false,"hooks":[]}`。保留已有条目。

## 新建 Hook

1. 在指定工作区创建 `src/hooks/<文件名>.ts`，或使用用户指定的已有 `.ts` / `.mts` 文件。按 SDK 实现并默认导出 `Handler` 类型的异步函数。
2. 在 `sdk/bindings.d.ts` 追加下行，`N` 取现有绑定数，替换事件和相对路径。

```ts
export type HookN = Check<Handler<'事件名'>, typeof import('../src/hooks/文件名.ts').default>
```

3. 将目标工作区的 `enabled` 设为 `false`，向其 `hooks` 数组追加下列记录。Hook ID 使用新 UUID，入口在本工作区内唯一。命令型 Hook 另需用户指定 `commandName`（不含 `/`）。

```json
{"id":"<Hook ID>","name":"<Hook 名>","event":"<事件名>","entry":"src/hooks/<文件名>.ts","enabled":true}
```
