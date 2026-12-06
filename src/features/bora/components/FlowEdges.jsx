import { useId, useLayoutEffect, useRef, useState } from 'react'
import styles from './FlowEdges.module.css'

const CORNER = 12 // radius of the elbow bends
const BEND_ABOVE = 32 // the turn happens this far above the target, so wires spanning levels run in the gap

/** Rounded elbow from (x0, y0) down to (x1, y1): drop, turn, run across, turn, drop. */
function elbow(x0, y0, x1, y1) {
  const bendY = Math.max(y0 + CORNER, y1 - BEND_ABOVE)
  const dx = x1 - x0
  if (Math.abs(dx) < 1) return `M ${x0} ${y0} V ${y1}`
  const dir = Math.sign(dx)
  const r = Math.min(CORNER, Math.abs(dx) / 2, (y1 - y0) / 2)
  return [
    `M ${x0} ${y0}`,
    `V ${bendY - r}`,
    `Q ${x0} ${bendY} ${x0 + dir * r} ${bendY}`,
    `H ${x1 - dir * r}`,
    `Q ${x1} ${bendY} ${x1} ${bendY + r}`,
    `V ${y1}`,
  ].join(' ')
}

/** Smooth curve for the wire that follows the pointer while connecting. */
function curve(x0, y0, x1, y1) {
  const pull = Math.max(40, Math.abs(y1 - y0) / 2)
  return `M ${x0} ${y0} C ${x0} ${y0 + pull}, ${x1} ${y1 - pull}, ${x1} ${y1}`
}

/**
 * Draws the wires of the flow it is placed in (its parent element). Nodes are elements marked
 * data-flow-node="<id>"; each edge runs from the bottom of `from` to the top of `to`, with an arrowhead.
 *
 * edges: [{ from, to, kind, highlight }]
 *   kind: 'lit' (between real parts) | 'slot' (to an empty slot, inviting)
 *   highlight: on the active part's path back to the design doc
 * focusing: a part is active, so wires off its path step back
 * pending: { from, x, y, target? } while dragging a new connection (x, y in client coordinates);
 *   with a target the wire snaps to the top of that part instead of following the pointer
 */
export function FlowEdges({ edges, focusing, pending }) {
  const svg = useRef(null)
  const markerId = `arrow${useId().replace(/[^\w-]/g, '')}` // safe inside url(#…)
  const [view, setView] = useState({ width: 0, height: 0, paths: [] })
  const [pendingPath, setPendingPath] = useState(null)
  const signature = edges.map((e) => `${e.from}>${e.to}:${e.kind}:${e.highlight}`).join('|')

  useLayoutEffect(() => {
    const container = svg.current.parentElement
    const nodes = new Map([...container.querySelectorAll('[data-flow-node]')].map((n) => [n.dataset.flowNode, n]))
    const measure = () => {
      const box = container.getBoundingClientRect()
      const paths = edges.flatMap(({ from, to, kind, highlight }) => {
        const a = nodes.get(from)?.getBoundingClientRect()
        const b = nodes.get(to)?.getBoundingClientRect()
        if (!a || !b) return []
        const d = elbow(a.left + a.width / 2 - box.left, a.bottom - box.top, b.left + b.width / 2 - box.left, b.top - box.top)
        return [{ id: `${from}>${to}`, kind, highlight, d }]
      })
      setView({ width: box.width, height: box.height, paths })
    }
    measure()
    // Nodes can change size on their own (a slot widening into a text field), so watch them too.
    const observer = new ResizeObserver(measure)
    observer.observe(container)
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
    // `signature` stands in for `edges`, which is a new array every render.
  }, [signature])

  useLayoutEffect(() => {
    if (!pending) return setPendingPath(null)
    const container = svg.current.parentElement
    const box = container.getBoundingClientRect()
    const rect = (id) => container.querySelector(`[data-flow-node="${id}"]`)?.getBoundingClientRect()
    const a = rect(pending.from)
    const b = pending.target && rect(pending.target)
    const end = b ? { x: b.left + b.width / 2, y: b.top } : { x: pending.x, y: pending.y }
    if (a) setPendingPath(curve(a.left + a.width / 2 - box.left, a.bottom - box.top, end.x - box.left, end.y - box.top))
  }, [pending])

  const arrow = (kind) => `url(#${markerId}-${kind})`

  return (
    <svg ref={svg} className={styles.edges} data-focusing={focusing} width={view.width} height={view.height} aria-hidden>
      <defs>
        {['lit', 'slot', 'path'].map((kind) => (
          <marker key={kind} id={`${markerId}-${kind}`} className={styles[`arrow_${kind}`]} viewBox="0 0 8 8"
            refX="7" refY="4" markerWidth="7" markerHeight="7" markerUnits="userSpaceOnUse" orient="auto">
            <path d="M 0 0.5 L 7.5 4 L 0 7.5 z" />
          </marker>
        ))}
      </defs>

      {view.paths.map(({ id, kind, highlight, d }) => (
        <g key={id} className={`${styles[kind]} ${highlight ? styles.path : ''}`}>
          <path d={d} className={styles.wire} markerEnd={arrow(highlight ? 'path' : kind)} />
          {/* pathLength normalises the dash maths, so the spark travels every wire in the same time. */}
          <path d={d} className={styles.spark} pathLength="100" />
        </g>
      ))}

      {pendingPath && <path d={pendingPath} className={styles.pending} markerEnd={arrow('path')} />}
    </svg>
  )
}
