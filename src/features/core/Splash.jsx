import { APP_NAME, CORE_STATUS_TEXT } from '../../constants/app.js'
import styles from './Splash.module.css'

/** Full-screen brand moment shown while the Java core is starting. */
export function Splash() {
  return (
    <div className={styles.splash}>
      <h1 className={styles.brand}>{APP_NAME}</h1>
      <p className={styles.status}>{CORE_STATUS_TEXT.starting}</p>
    </div>
  )
}
