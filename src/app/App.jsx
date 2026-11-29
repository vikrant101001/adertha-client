import { useCoreStatus } from '../features/core/useCoreStatus.js'
import { Splash } from '../features/core/Splash.jsx'
import { Sidebar } from './Sidebar.jsx'
import { BorasPage } from '../features/boras/BorasPage.jsx'
import styles from './App.module.css'

export function App() {
  const core = useCoreStatus()

  // The core takes a few seconds to start; show the splash until it answers once.
  if (core.isPending) return <Splash />

  return (
    <div className={styles.shell}>
      <Sidebar coreOnline={core.failureCount === 0} />
      <main className={styles.main}>
        <BorasPage />
      </main>
    </div>
  )
}
