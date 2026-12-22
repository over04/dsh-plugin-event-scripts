import type { HTMLAttributes, ReactNode } from 'react'
import { plugin, type FileItem as Item } from '../../shared/protocol.js'
import type { Studio } from '../state/studio.js'

// Only explicit conversation actions use a Session; every path is rooted in the captured script project.
export const kind = `${plugin}.file`
interface Target { kind: string; value: Item }
export interface MenuProps {
  useContextMenu?: () => { getTriggerProps(target: Target, attributes: {tabIndex: number}, opener: string): HTMLAttributes<HTMLElement> }
  renderFactorySlot(name: 'contextMenu.button', props: {target: Target; label: string; size:'row'; opener:string}): ReactNode
}

export function pathOf(studio:Studio, item:Item) {
  if (!item.path && item.directory) return studio.catalog.find(w => w.id === item.id)?.root
  const ws = studio.workspace
  if (ws?.id !== item.id || !studio.project?.files.some(f => f.path === item.path && f.directory === item.directory)) return
  return ws.root.startsWith('/') ? `${ws.root}/${item.path}` : `${ws.root}\\${item.path.replaceAll('/', '\\')}`
}
