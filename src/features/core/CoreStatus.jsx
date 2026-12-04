import { CORE_STATUS_TEXT } from '../../constants/app.js'
import { useCoreStatus } from './useCoreStatus.js'
import styles from './CoreStatus.module.css'

/** Small "Core online / Reconnecting…" indicator. */
export function CoreStatus() {
  const online = useCoreStatus().failureCount === 0

  return (
    <div className={styles.status} title={online ? CORE_STATUS_TEXT.onlineHint : CORE_STATUS_TEXT.offlineHint}>
      <span className={online ? styles.online : styles.offline} />
      {online ? CORE_STATUS_TEXT.online : CORE_STATUS_TEXT.offline}
    </div>
  )
}
