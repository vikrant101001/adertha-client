import { Layers } from 'lucide-react'
import { Button } from '../../../components/ui/Button.jsx'
import { SHORTCUTS } from '../../../constants/config.js'
import { ICON } from '../../../constants/ui.js'
import styles from './EmptyState.module.css'

export function EmptyState({ onCreate }) {
  return (
    <div className={styles.empty}>
      <div className={styles.icon}><Layers {...ICON.lg} /></div>
      <h2 className={styles.title}>No Boras yet</h2>
      <p className={styles.text}>A Bora is a project with a shared vision. Create one to bring your team's work back to what it's for.</p>
      <Button variant="ghost" onClick={onCreate} kbd={SHORTCUTS.newBora.toUpperCase()}>Create your first Bora</Button>
    </div>
  )
}
