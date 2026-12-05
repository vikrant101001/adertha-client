import { CoreGate } from '../features/core/CoreGate.jsx'
import { BorasPage } from '../features/boras/BorasPage.jsx'
import { Sidebar } from './Sidebar.jsx'
import styles from './App.module.css'

/** Layout only: the core gate, the sidebar and the current page. */
export function App() {
  return (
    <CoreGate>
      <div className={styles.shell}>
        <Sidebar />
        <main className={styles.main}>
          <BorasPage />
        </main>
      </div>
    </CoreGate>
  )
}
