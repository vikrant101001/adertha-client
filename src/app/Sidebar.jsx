import { APP_NAME, NAV_ITEMS } from '../constants/app.js'
import { ICON } from '../constants/ui.js'
import { CoreStatus } from '../features/core/CoreStatus.jsx'
import { ThemeToggle } from '../features/theme/ThemeToggle.jsx'
import styles from './Sidebar.module.css'

// Single screen for now; becomes router state when there are more pages.
const ACTIVE_ITEM = NAV_ITEMS[0].id

export function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>{APP_NAME}</div>

      <nav className={styles.nav}>
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <a key={id} className={styles.item} aria-current={id === ACTIVE_ITEM ? 'page' : undefined}>
            <Icon {...ICON.md} />
            {label}
          </a>
        ))}
      </nav>

      <div className={styles.footer}>
        <CoreStatus />
        <ThemeToggle />
      </div>
    </aside>
  )
}
