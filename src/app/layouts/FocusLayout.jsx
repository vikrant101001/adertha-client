import { Breadcrumbs } from '../../components/ui/Breadcrumbs.jsx'
import { CoreStatus } from '../../features/core/CoreStatus.jsx'
import { ThemeToggle } from '../../features/theme/ThemeToggle.jsx'
import styles from './FocusLayout.module.css'

/**
 * Full-width layout for working inside one thing (a Bora): no sidebar, just a top bar
 * with the trail back on the left, and the page's actions plus app controls on the right.
 * crumbs: [{ label, to? }]; actions: the page's own buttons.
 */
export function FocusLayout({ crumbs, actions, children }) {
  return (
    <div className={styles.shell}>
      <header className={styles.topbar}>
        <Breadcrumbs crumbs={crumbs} />
        <div className={styles.controls}>
          <CoreStatus compact />
          <ThemeToggle />
          {actions}
        </div>
      </header>
      <main className={styles.main}>{children}</main>
    </div>
  )
}
