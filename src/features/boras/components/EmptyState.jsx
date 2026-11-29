import { Layers } from 'lucide-react'
import { Button } from '../../../components/ui/Button.jsx'
import styles from './EmptyState.module.css'

export function EmptyState({ onCreate }) {
  return (
    <div className={styles.empty}>
      <div className={styles.icon}><Layers size={20} strokeWidth={1.5} /></div>
      <h2 className={styles.title}>No Boras yet</h2>
      <p className={styles.text}>A Bora is a project with a shared vision. Create one to bring your team's work back to what it's for.</p>
      <Button variant="ghost" onClick={onCreate} kbd="C">Create your first Bora</Button>
    </div>
  )
}
