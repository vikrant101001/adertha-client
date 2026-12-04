import { useCallback, useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { SHORTCUTS } from '../../constants/config.js'
import { ICON } from '../../constants/ui.js'
import { useShortcut } from '../../lib/useShortcut.js'
import { useBoras } from './hooks.js'
import { BoraList, BoraListSkeleton } from './components/BoraList.jsx'
import { EmptyState } from './components/EmptyState.jsx'
import { CreateBoraDialog } from './components/CreateBoraDialog.jsx'
import styles from './BorasPage.module.css'

export function BorasPage() {
  const boras = useBoras()
  const [creating, setCreating] = useState(false)
  const openCreate = useCallback(() => setCreating(true), [])
  useShortcut(SHORTCUTS.newBora, openCreate)

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>
          Boras
          {boras.data?.length > 0 && <span className={styles.count}>{boras.data.length}</span>}
        </h1>
        <Button onClick={openCreate} kbd={SHORTCUTS.newBora.toUpperCase()}>
          <Plus {...ICON.sm} />
          New Bora
        </Button>
      </header>

      {boras.isPending && <BoraListSkeleton />}
      {boras.isError && <p className={styles.error}>Couldn't load Boras: {boras.error.message}</p>}
      {boras.data?.length === 0 && <EmptyState onCreate={openCreate} />}
      {boras.data?.length > 0 && <BoraList boras={boras.data} />}

      <CreateBoraDialog open={creating} onClose={() => setCreating(false)} />
    </div>
  )
}
