import { type FileItem as Item } from '../../shared/protocol.js'
import { React } from '../platform/native.js'
import { kind, type MenuProps } from './types.js'

export function useFileRows({ useContextMenu, renderFactorySlot }: MenuProps) {
  const bindings = useContextMenu?.()
  const prefix = React.useId()
  return (value:Item, label = value.path, button = true) => {
    const target = { kind, value }
    const opener = `${prefix}:${value.id}:${value.path}`
    return {
      trigger:bindings?.getTriggerProps(target, {tabIndex:-1}, opener),
      more:button && bindings ? renderFactorySlot('contextMenu.button', { target, opener, size:'row', label:`${label} 的操作` }) : null,
    }
  }
}
