import { Link, useParams } from 'react-router'
import { FocusLayout } from '../../../app/layouts/FocusLayout.jsx'
import { ROUTES } from '../../../constants/routes.js'
import { useBora } from '../../boras/hooks.js'
import { boraCrumbs } from '../crumbs.js'
import styles from './BoraGate.module.css'

/** Loads the Bora named in the URL; renders children(bora) once it's there, or a quiet status if not. */
export function BoraGate({ children }) {
  const { boraId } = useParams()
  const bora = useBora(boraId)

  if (bora.isPending) return null
  if (bora.data) return children(bora.data)
  return (
    <FocusLayout crumbs={boraCrumbs()}>
      <p className={styles.status}>
        {bora.isError
          ? `Couldn't load this Bora: ${bora.error.message}`
          : <>This Bora doesn't exist. <Link to={ROUTES.boras} className={styles.link}>Back to Boras</Link></>}
      </p>
    </FocusLayout>
  )
}
