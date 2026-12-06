import { useLayoutEffect, useRef, useState } from 'react'
import { BORA_FLOW_TEXT as TEXT, FLOW_SHORTCUTS, FLOW_STATS, PART_SLOTS } from '../../../constants/bora.js'
import { ancestorsOf, canConnect, DOC, layoutRows, parentsOf } from '../flow/graph.js'
import { useBoraGraph } from '../flow/useBoraGraph.js'
import { DesignDocNode } from './DesignDocNode.jsx'
import { FinishLine } from './FinishLine.jsx'
import { FlowEdges } from './FlowEdges.jsx'
import { PartNode } from './PartNode.jsx'
import { PartSlot } from './PartSlot.jsx'
import styles from './BoraFlow.module.css'

const DRAG_THRESHOLD_PX = 5 // less movement than this between press and release is a click
const SNAP_PX = 28 // the wire snaps to a part once the pointer is this close to it
const TOAST_MS = 1800
const slotNodeId = (i) => `slot-${i}`

/**
 * Labels for each empty slot. The last one suggests a Sub-Bora and the others cycle through
 * examples; when only one slot is left it cycles through everything.
 */
function slotLabels(count) {
  const all = [PART_SLOTS.fixed, ...PART_SLOTS.cycling.flat()]
  if (count === 1) return [all]
  return Array.from({ length: count }, (_, i) =>
    i === count - 1 ? [PART_SLOTS.fixed] : PART_SLOTS.cycling[i % PART_SLOTS.cycling.length])
}

/** After React has rendered, move keyboard focus to a node (so Tab, Tab, Tab builds a chain). */
function focusNode(id) {
  if (id && id !== DOC) requestAnimationFrame(() => document.querySelector(`[data-flow-node="${id}"]`)?.focus())
}

/**
 * The Bora as a flowchart: the design doc at the root, parts branching below it (any depth, and
 * several parts can lead into one), and the finish line the work is heading to.
 * UI only for now: none of this is saved to the core yet, so it resets when you leave.
 */
export function BoraFlow() {
  const [doc, setDoc] = useState(null)
  const [reached, setReached] = useState(0)
  const { graph, add, rename, connect, remove } = useBoraGraph()
  const [hovered, setHovered] = useState(null)
  const [focused, setFocused] = useState(null)
  const [drag, setDrag] = useState(null) // { from, x, y, target, targets } while connecting

  const rows = layoutRows(graph.nodes, graph.edges)
  const levels = rows.length ? rows : [[]]
  const slots = slotLabels(Math.max(1, PART_SLOTS.count - (rows[0]?.length ?? 0)))

  // The active part (dragged from, hovered, or focused) and its path back to the design doc.
  const active = drag?.from ?? hovered ?? focused
  const lineage = active ? new Set([active, ...ancestorsOf(active, graph.edges)]) : null
  const edges = [
    ...graph.edges.map((e) => ({ ...e, kind: 'lit', highlight: !!lineage?.has(e.from) && lineage.has(e.to) })),
    ...slots.map((_, i) => ({ from: DOC, to: slotNodeId(i), kind: 'slot', highlight: false })),
  ]

  const named = graph.nodes.filter((n) => !n.draft)
  const stats = {
    parts: named.length,
    levels: rows.length,
    merges: named.filter((n) => parentsOf(n.id, graph.edges).length > 1).length,
  }

  // A short message at the bottom of the window: what to do while connecting, then what happened.
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)
  const flash = (text) => {
    clearTimeout(toastTimer.current)
    setToast(text)
    toastTimer.current = setTimeout(() => setToast(null), TOAST_MS)
  }

  /**
   * Pressing a part's connection dot or "Add below": a click adds a part under `from`;
   * a drag draws a wire that snaps to any part that can take it, and connects on release.
   */
  const onHandleDown = (from, e) => {
    e.preventDefault()
    const start = { x: e.clientX, y: e.clientY }
    const targets = graph.nodes.filter((n) => !n.draft && canConnect(from, n.id, graph.edges)).map((n) => n.id)
    let moved = false
    let target = null
    const nearest = (x, y) => targets.find((id) => {
      const r = document.querySelector(`[data-flow-node="${id}"]`)?.getBoundingClientRect()
      return r && x > r.left - SNAP_PX && x < r.right + SNAP_PX && y > r.top - SNAP_PX && y < r.bottom + SNAP_PX
    }) ?? null
    const move = (ev) => {
      if (!moved && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < DRAG_THRESHOLD_PX) return
      if (!moved) setToast(targets.length ? TEXT.connecting : TEXT.nothingToConnect)
      moved = true
      target = nearest(ev.clientX, ev.clientY)
      setDrag({ from, x: ev.clientX, y: ev.clientY, target, targets: new Set(targets) })
    }
    const stop = (commit) => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('keydown', esc)
      setDrag(null)
      if (moved) setToast(null)
      if (!commit) return
      if (!moved) add(from)
      else if (target) {
        connect(from, target)
        const name = (id) => graph.nodes.find((n) => n.id === id)?.name
        flash(TEXT.connected(name(from), name(target)))
      }
    }
    const up = () => stop(true)
    const esc = (ev) => ev.key === 'Escape' && stop(false)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('keydown', esc)
  }

  const nodeHandlers = (node) => {
    const parent = parentsOf(node.id, graph.edges)[0]
    return {
      onName: (name) => {
        rename(node.id, name)
        focusNode(name ? node.id : node.draft ? parent : node.id)
      },
      onAddBelow: () => add(node.id),
      onRemove: () => {
        remove(node.id)
        focusNode(parent)
      },
      onHandleDown: (e) => onHandleDown(node.id, e),
      onHover: (on) => setHovered((id) => (on ? node.id : id === node.id ? null : id)),
      onFocusChange: (on) => setFocused((id) => (on ? node.id : id === node.id ? null : id)),
    }
  }

  // When a level is wider than the window, keep the view centred under the design doc.
  const canvas = useRef(null)
  const shape = rows.map((row) => row.length).join(',')
  useLayoutEffect(() => {
    const el = canvas.current
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2
  }, [shape])

  return (
    // The canvas scrolls sideways when a level is wider than the window; the flow stays centred otherwise.
    <div className={styles.canvas} ref={canvas} data-connecting={!!drag}>
      <div className={styles.flow}>
        <FlowEdges edges={edges} focusing={!!lineage} pending={drag} />

        <div className={styles.root} data-flow-node={DOC}>
          <DesignDocNode doc={doc} onChange={setDoc} />
        </div>

        {levels.map((row, r) => (
          <div key={r} className={styles.level}>
            {row.map((node) => (
              <PartNode
                key={node.id}
                node={node}
                state={{
                  active: node.id === active,
                  inLineage: !lineage || lineage.has(node.id),
                  dropTarget: drag?.target === node.id,
                  canDrop: drag && node.id !== drag.from ? drag.targets.has(node.id) : undefined,
                  connecting: !!drag,
                  parentCount: parentsOf(node.id, graph.edges).length,
                }}
                {...nodeHandlers(node)}
              />
            ))}
            {r === 0 && slots.map((labels, i) => (
              <PartSlot key={slotNodeId(i)} id={slotNodeId(i)} labels={labels}
                delayMs={i * PART_SLOTS.flipStaggerMs} compact={row.length >= PART_SLOTS.count}
                onCreate={(name) => focusNode(add(DOC, name))} />
            ))}
          </div>
        ))}

        {stats.parts > 0 && (
          <p className={styles.stats}>
            {FLOW_STATS.map(({ id, label }) => (
              <span key={id} className={styles.stat}><strong>{stats[id]}</strong> {label(stats[id])}</span>
            ))}
          </p>
        )}

        <FinishLine reached={reached} onChange={setReached} />

        <ul className={styles.shortcuts} aria-label="Shortcuts">
          {FLOW_SHORTCUTS.map(({ keys, label }) => (
            <li key={label}>
              {keys.map((k) => <kbd key={k} className={styles.kbd}>{k}</kbd>)}
              {label}
            </li>
          ))}
        </ul>
        <p className={styles.srOnly}>{TEXT.connectHint}</p>

        {toast && <div className={styles.toast} role="status">{toast}</div>}
      </div>
    </div>
  )
}
