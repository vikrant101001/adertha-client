import { ChevronRight } from 'lucide-react'
import { BORA_FLOW_TEXT as TEXT, MILESTONES } from '../../../constants/bora.js'
import { ICON } from '../../../constants/ui.js'
import { MilestoneNode } from './MilestoneNode.jsx'
import styles from './FinishLine.module.css'

/**
 * Where the Bora is headed: its milestones, in order, below the parts. Not wired to the parts yet.
 * reached: how many milestones, in order, are reached.
 */
export function FinishLine({ reached, onChange }) {
  // Reaching a milestone needs the ones before it; undoing one undoes the ones after it.
  const toggle = (i) => onChange(reached > i ? i : i + 1)

  return (
    <section className={styles.finish} aria-label={TEXT.finishLine}>
      <div className={styles.horizon}><span>{TEXT.finishLine}</span></div>
      <div className={styles.milestones}>
        {MILESTONES.map((milestone, i) => (
          <div key={milestone.id} className={styles.step}>
            {i > 0 && <ChevronRight {...ICON.sm} className={styles.then} aria-hidden />}
            <MilestoneNode milestone={milestone} reached={reached > i} locked={reached < i} onToggle={() => toggle(i)} />
          </div>
        ))}
      </div>
    </section>
  )
}
