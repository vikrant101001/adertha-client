import styles from './Splash.module.css'

export function Splash() {
  return (
    <div className={styles.splash}>
      <h1 className={styles.brand}>Adertha</h1>
      <p className={styles.status}>Waking the core…</p>
    </div>
  )
}
