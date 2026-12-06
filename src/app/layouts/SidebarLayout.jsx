import { Outlet } from 'react-router'
import { Sidebar } from '../Sidebar.jsx'
import styles from './SidebarLayout.module.css'

/** Sidebar + content panel, for the top-level screens (the Boras list). */
export function SidebarLayout() {
  return (
    <div className={styles.shell}>
      <Sidebar />
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
