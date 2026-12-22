import { problem } from '../../shared/protocol.js'
import { React, ui } from '../platform/native.js'
import { under } from '../../shared/path.js'
import type { Studio } from '../state/studio.js'
import type { FilePrompt } from '../state/project.js'
import { Dialog } from './frame.js'
import { WorkspaceDialog } from './workspace.js'

function FileDialog({studio,action}: {studio:Studio; action:FilePrompt}) {
  const [name,setName] = React.useState('')
  const [error,setError] = React.useState('')
  const remove = action.kind === 'delete'
  const title = (remove ? '删除' : '新建') + (action.directory ? '文件夹' : '文件')
  const ws = studio.catalog.find(w => w.id === action.id)
  const bound = remove ? ws?.hooks.filter(h => under(h.entry,action.path)) ?? [] : []
  const close = () => { if (!studio.files.managing) { studio.files.filePrompt=undefined; studio.publish() } }
  return <Dialog title={title} busy={studio.files.managing} error={error} close={close}>
    <form className="es-fields" onSubmit={e => {
      e.preventDefault()
      void studio.files.manage(remove ? action : {...action,name}).catch(error => setError(problem(error)))
    }}>
      {remove ? <>
        <div>确认删除 <strong>{action.path}</strong>{action.directory && ' 及其全部内容'}？</div>
        {bound.length > 0 && <div className="es-issue">同时移除 {bound.length} 个 Hook 的绑定：{bound.map(h => h.name).join('、')}</div>}
      </> : <>
        <label>{action.directory ? '文件夹名称' : '文件名'}<ui.Input data-modal-autofocus value={name} maxLength={180}
          placeholder={action.directory ? '例如：utils' : '例如：format.ts'} onChange={e => setName(e.target.value)}/></label>
        <span className="es-muted">{ws?.name}{action.folder && ` / ${action.folder}`}</span>
      </>}
      <div className="es-dialog-actions es-row">
        <ui.Button variant="ghost" type="button" data-modal-autofocus={remove || undefined} disabled={studio.files.managing} onClick={close}>取消</ui.Button>
        <ui.Button variant="primary" type="submit" className={remove ? 'es-delete' : undefined} disabled={studio.files.managing || (!remove && !name.trim())}>
          {remove ? '删除' : '创建'}</ui.Button>
      </div>
    </form>
  </Dialog>
}

export function Dialogs({studio}: {studio: Studio}) {
  if (studio.files.filePrompt) return <FileDialog studio={studio} action={studio.files.filePrompt}/>
  if (studio.tabs.discard) {
    const tab = studio.tabs.discard
    const cancel = () => { studio.tabs.discard = undefined; studio.publish() }
    return <ui.Modal open className="es-modal" title="文件有未保存的改动" closeLabel="关闭" tone="warning" onClose={cancel}
      footer={<><ui.Button variant="outline" onClick={cancel}>继续编辑</ui.Button>
        <ui.Button variant="primary" onClick={() => studio.tabs.close(tab, true)}>放弃改动</ui.Button></>}>
      放弃改动后，{tab.path} 将关闭，未保存的内容将丢失。
    </ui.Modal>
  }
  if (!studio.edit) return null
  return <WorkspaceDialog key={studio.edit} studio={studio} ws={studio.catalog.find(w => w.id === studio.edit)}/>
}
