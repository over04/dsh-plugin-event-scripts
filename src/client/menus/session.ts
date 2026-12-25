import { leaf } from '../../shared/path.js'
import { plugin } from '../../shared/protocol.js'
import type { Studio } from '../state/studio.js'
import { kind, pathOf } from './types.js'
import type { Action, SessionScope, MenuScope } from '../platform/menus.js'

// 旧版没有 reference.file 菜单，使用与原生文件拖入相同的草稿接口。
function appendReference(scope: SessionScope, ctx: unknown, path: string, label: string) {
  if (/[\x00-\x1f\x7f-\x9f"]/u.test(path)) throw Error('文件路径无法引用')
  const ref = /\s/u.test(path) ? `@"${path}"` : `@${path}`
  const reference = {source:'reference', appearance:'file', ref, label, clipboardText:ref} as const
  const input = scope.conversation.input.for(ctx)
  const added = input.addReferences ? input.addReferences([reference]) : input.addFiles?.([reference], [])
  if (!added) throw Error('当前草稿不可编辑')
  scope.layout.selectPanel(null)
  input.focus()
}

// 在执行时解析原生菜单，仍以打开菜单时的会话绑定为准。
export function registerSessionActions(ctx: MenuScope, scope: SessionScope, studio: Studio) {
  const menus = ctx.contextMenus
  const current = () => scope.uiSession.adapter.current.getSnapshot().key
  const group = (id:string, order:number, chat:boolean) => scope.effect(() => {
    const lifetime = new AbortController()
    const off = menus.register({id, target:kind, order, resolve(item) {
      const path = pathOf(studio,item)
      if (!path || item.directory) return []
      const sessionId = current()
      const binding = sessionId && scope.sessions.binding(sessionId)
      const native = (action:string, label:string, key:string):Action => ({
        id:action, label, icon:{key}, disabled:!binding, failureLabel:chat ? '无法添加到当前对话' : '当前会话无法预览此文件',
        run:async () => {
          if (!sessionId || !binding) return
          const menu = menus.resolve({kind:'file',value:{sessionId,path}})
          try {
            await menu.ready
            if (lifetime.signal.aborted) return
            const target = menu.source.getSnapshot().find(a => a.id === action)
            if (target?.disabled || current() !== sessionId || scope.sessions.binding(sessionId) !== binding) {
              throw Error('当前会话的文件操作不可用')
            }
            if (!target) {
              if (chat) return appendReference(scope, binding.ctx, path, leaf(item.path))
              throw Error('当前会话的文件操作不可用')
            }
            scope.layout.selectPanel(null)
            menu.select(target.id)
          } finally { menu.dispose() }
        },
      })
      return chat ? [{...native('reference.file/addToChat','添加到对话',`${kind}.add`),separatorBefore:true}] : [
        native('open-in-app.file/sidebar','在侧边栏打开','open-in-app.sidebar'),
        native('open-in-app.file/float','在浮窗中打开','open-in-app.float'),
      ]
    }})
    return () => { lifetime.abort(); off() }
  }, `${plugin}: ${id}`)
  group('preview', 15, false)
  group('reference', 50, true)
}
