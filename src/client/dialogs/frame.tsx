import { React } from '../platform/native.js'
import type { ReactNode } from 'react'
import { ui } from '../platform/native.js'

export function Dialog({ title, close, children, wide, busy, error, back }: {
  title:string; close():void; children:ReactNode; wide?:boolean; busy:boolean; error:string; back?:() => void
}) {
  return <ui.Modal open headless title={title} className={`es-modal es-dialog${wide ? ' es-wide' : ''}`} onClose={back ?? close}>
    <div className="es-dialog-head es-row">
      {back && <ui.Button type="button" className="es-icon" size="sm" variant="ghost" aria-label="返回工作区" disabled={busy} onClick={back}>
        <ui.IconChevronLeftOutlineRegular size={17}/></ui.Button>}
      <h2>{title}</h2>
      <ui.Button type="button" className="es-icon" size="sm" variant="ghost" aria-label="关闭" disabled={busy} onClick={close}>
        <ui.IconCloseOutlineRegular size={15}/></ui.Button>
    </div>
    <div className="es-dialog-body" aria-busy={busy}>
      {children}
      {error && <div className="es-error" role="alert">{error}</div>}
    </div>
  </ui.Modal>
}

export function Actions({cancel,submit,disabled,busy}: {cancel():void; submit:string; disabled?:boolean; busy:boolean}) {
  return <div className="es-dialog-actions es-row">
    <ui.Button type="button" variant="ghost" disabled={busy} onClick={cancel}>取消</ui.Button>
    <ui.Button type="submit" variant="primary" disabled={busy || disabled}>{busy ? '处理中…' : submit}</ui.Button>
  </div>
}
