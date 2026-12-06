import { Link } from 'react-router'
import { Settings } from 'lucide-react'
import { FocusLayout } from '../../app/layouts/FocusLayout.jsx'
import { ROUTES } from '../../constants/routes.js'
import { ICON } from '../../constants/ui.js'
import { BoraGate } from './components/BoraGate.jsx'
import { BoraFlow } from './components/BoraFlow.jsx'
import { boraCrumbs } from './crumbs.js'
import styles from './BoraPage.module.css'

export function BoraPage() {
  return <BoraGate>{(bora) => <BoraView bora={bora} />}</BoraGate>
}

function BoraView({ bora }) {
  const settings = (
    <Link to={ROUTES.boraSettings(bora.id)} className={styles.settings} title="Settings">
      <Settings {...ICON.sm} />
      <span className={styles.settingsLabel}>Settings</span>
    </Link>
  )

  return (
    <FocusLayout crumbs={boraCrumbs(bora)} actions={settings}>
      <div className={styles.page}>
        <div className={styles.intro}>
          <h1 className={styles.name}>{bora.name}</h1>
          {bora.vision && <p className={styles.vision}>{bora.vision}</p>}
        </div>

        {/* Keyed by Bora so switching Boras starts a fresh flow. */}
        <BoraFlow key={bora.id} />
      </div>
    </FocusLayout>
  )
}
