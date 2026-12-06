import { NavLink } from 'react-router'
import { APP_NAME, NAV_ITEMS } from '../constants/app.js'
import { ICON } from '../constants/ui.js'
import { CoreStatus } from '../features/core/CoreStatus.jsx'
import { ThemeToggle } from '../features/theme/ThemeToggle.jsx'
import styles from './Sidebar.module.css'

export function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand} title={APP_NAME}>
        <span className={styles.full}>{APP_NAME}</span>
        <span className={styles.short} aria-hidden>{APP_NAME[0]}</span>
      </div>

      <nav className={styles.nav}>
        {/* NavLink sets aria-current="page" on its route and every page under it. */}
        {NAV_ITEMS.map(({ id, label, icon: Icon, to }) => (
          <NavLink key={id} to={to} className={styles.item} title={label}>
            <Icon {...ICON.md} />
            <span className={styles.label}>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className={styles.footer}>
        <CoreStatus />
        <ThemeToggle />
      </div>
    </aside>
  )
}
