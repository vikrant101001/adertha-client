import { Layers } from 'lucide-react'
import styles from './Sidebar.module.css'

export function Sidebar({ coreOnline }) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>Adertha</div>

      <nav className={styles.nav}>
        <a className={styles.item} aria-current="page">
          <Layers size={15} strokeWidth={1.75} />
          Boras
        </a>
      </nav>

      <div className={styles.footer} title={coreOnline ? 'Adertha core is running' : 'Trying to reach the Adertha core'}>
        <span className={coreOnline ? styles.dotOnline : styles.dotOffline} />
        {coreOnline ? 'Core online' : 'Reconnecting…'}
      </div>
    </aside>
  )
}
