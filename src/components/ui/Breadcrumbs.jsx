import { Fragment } from 'react'
import { Link } from 'react-router'
import { ChevronRight } from 'lucide-react'
import { ICON } from '../../constants/ui.js'
import styles from './Breadcrumbs.module.css'

/**
 * crumbs: [{ label, to?, brand? }]. Crumbs with `to` are links; the last is the current page.
 * `brand` renders the crumb in the app's wordmark style.
 */
export function Breadcrumbs({ crumbs }) {
  return (
    <nav className={styles.crumbs} aria-label="Breadcrumb">
      {crumbs.map(({ label, to, brand }, i) => {
        const last = i === crumbs.length - 1
        const className = `${last ? styles.current : styles.crumb} ${brand ? styles.brand : ''}`
        return (
          <Fragment key={`${i}-${label}`}>
            {i > 0 && <ChevronRight {...ICON.xs} className={styles.sep} aria-hidden />}
            {to && !last
              ? <Link to={to} className={className}>{label}</Link>
              : <span className={className} aria-current={last ? 'page' : undefined}>{label}</span>}
          </Fragment>
        )
      })}
    </nav>
  )
}
