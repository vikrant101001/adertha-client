import { CORE_STATUS_TEXT } from '../../constants/app.js'
import { useCoreStatus } from './useCoreStatus.js'
import styles from './CoreStatus.module.css'

/** "Core online / Reconnecting…" indicator. compact: just the dot (the text is in the tooltip). */
export function CoreStatus({ compact = false }) {
  const online = useCoreStatus().failureCount === 0
  const text = online ? CORE_STATUS_TEXT.online : CORE_STATUS_TEXT.offline

  return (
    <div className={styles.status} title={online ? CORE_STATUS_TEXT.onlineHint : CORE_STATUS_TEXT.offlineHint}
      role="status" aria-label={compact ? text : undefined}>
      <span className={online ? styles.online : styles.offline} />
      {!compact && <span className={styles.text}>{text}</span>}
    </div>
  )
}
