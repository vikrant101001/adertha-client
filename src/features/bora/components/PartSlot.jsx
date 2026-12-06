import { useEffect, useState } from 'react'
import { Plus } from 'lucide-react'
import { BORA_FLOW_TEXT as TEXT, PART_SLOTS } from '../../../constants/bora.js'
import { ICON } from '../../../constants/ui.js'
import { useReducedMotion } from '../../../lib/useReducedMotion.js'
import { NodeNameInput } from './NodeNameInput.jsx'
import styles from './PartNode.module.css'

/** Cycles through `labels` every `everyMs`, starting after `delayMs`. Holds still for reduced motion. */
function useFlippingLabel(labels, delayMs) {
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()
  const cycles = labels.length > 1 && !reduced

  useEffect(() => {
    if (!cycles) return
    let timer
    const start = setTimeout(() => {
      timer = setInterval(() => setIndex((i) => i + 1), PART_SLOTS.flipEveryMs)
    }, delayMs)
    return () => {
      clearTimeout(start)
      clearInterval(timer)
    }
  }, [cycles, delayMs])

  return { label: labels[index % labels.length], flip: index }
}

/**
 * An empty slot under the design doc, suggesting a part ("Frontend", "Sub-Bora"…).
 * Click it to name a part; Enter (or leaving the field) creates it, Esc cancels.
 * compact: just a + at the end of a row of parts; it widens while you type.
 */
export function PartSlot({ id, labels, delayMs, compact = false, onCreate }) {
  const [editing, setEditing] = useState(false)
  const { label, flip } = useFlippingLabel(labels, delayMs)

  return (
    <div className={`${styles.node} ${styles.slot}`} data-compact={compact && !editing} data-flow-node={id}>
      {editing
        ? <NodeNameInput placeholder={label} onDone={(name) => { setEditing(false); if (name) onCreate(name) }} />
        : (
          <button type="button" className={styles.slotButton} onClick={() => setEditing(true)} aria-label={`${TEXT.addPart}, for example ${label}`} title={compact ? TEXT.addPart : undefined}>
            <Plus {...ICON.sm} className={styles.plus} />
            {!compact && (
              <span className={styles.flipWindow}>
                {/* Keyed by flip count so each new label mounts and plays the flip-in. */}
                <span key={flip} className={styles.flipLabel}>{label}</span>
              </span>
            )}
          </button>
        )}
    </div>
  )
}
