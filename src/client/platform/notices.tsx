import { delivery, type Notice } from '../../shared/protocol.js'
import { endpointUrl } from './host.js'
import { React, ui } from './native.js'

// The shell outlives the workbench: scripts normally run while the chat is visible.
export function ScriptNotices({sessions}: {sessions:{ binding(id:string): unknown }}) {
  const [queue, setQueue] = React.useState<(Notice & {id:number})[]>([])
  const sequence = React.useRef(0)
  React.useEffect(() => {
    const source = new EventSource(endpointUrl())
    source.onmessage = event => {
      let data: unknown
      try { data = JSON.parse(event.data) } catch { return }
      const parsed = delivery.safeParse(data)
      if (!parsed.success || (parsed.data.sessionId !== null && !sessions.binding(parsed.data.sessionId))) return
      if (parsed.data.sessionId === null && !parsed.data.script) window.dispatchEvent(new Event('es:hook-disabled'))
      const next = { ...parsed.data, id:++sequence.current }
      setQueue(old => next.sessionId===null && !next.script && next.level==='error'
        ? [next,...old.filter(item=>item.level!=='warning').slice(0,4)]
        : [...old.slice(-4),next])
    }
    return () => source.close()
  }, [sessions])
  const current = queue[0]
  if (!current) return null
  const { id, level, text, holdMs } = current
  const icon = level === 'info' ? <ui.IconInfoOutlineRegular/> : level === 'error' ? <ui.IconWarningTriangleOutlineRegular/> : <ui.IconWarningOutlineRegular/>
  return <ui.Toast key={id} text={text} icon={<span className="es-toast-icon" data-level={level}>{level === 'success' ? <ui.IconCheckCircleOutlineRegular/> : icon}</span>} holdMs={holdMs}
    onDone={() => setQueue(old => old.filter(n => n.id !== id))}/>
}
