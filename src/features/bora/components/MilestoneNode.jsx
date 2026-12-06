import { Check } from 'lucide-react'
import { MILESTONE_TEXT as TEXT } from '../../../constants/bora.js'
import { ICON } from '../../../constants/ui.js'
import styles from './MilestoneNode.module.css'

/**
 * A milestone the Bora works towards (MVP, Shipped). Dimmed until reached; click to mark it
 * reached (it lights up) or to undo. Locked until the milestone before it is reached.
 */
export function MilestoneNode({ milestone, reached, locked, onToggle }) {
  const { id, label, hint, icon: Icon } = milestone
  const title = locked ? TEXT.locked : reached ? TEXT.reached : TEXT.markReached

  return (
    <button type="button" className={styles.milestone} data-milestone={id} data-reached={reached}
      disabled={locked} onClick={onToggle} title={title} aria-pressed={reached}>
      <span className={styles.icon}>{reached ? <Check {...ICON.sm} /> : <Icon {...ICON.sm} />}</span>
      <span className={styles.text}>
        <span className={styles.label}>{label}</span>
        <span className={styles.hint}>{hint}</span>
      </span>
    </button>
  )
}
