import { Link } from 'react-router'
import { ROUTES } from '../../../constants/routes.js'
import { fullDate, timeAgo } from '../../../lib/time.js'
import styles from './BoraList.module.css'

export function BoraList({ boras }) {
  return (
    <ul className={styles.list}>
      {boras.map((bora) => (
        <li key={bora.id}>
          <Link to={ROUTES.bora(bora.id)} className={styles.row}>
            <span className={styles.mark} aria-hidden>{bora.name[0].toUpperCase()}</span>
            <div className={styles.text}>
              <span className={styles.name}>{bora.name}</span>
              {bora.vision && <span className={styles.vision}>{bora.vision}</span>}
            </div>
            <time className={styles.time} dateTime={bora.createdAt} title={`Created ${fullDate(bora.createdAt)}`}>
              {timeAgo(bora.createdAt)}
            </time>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function BoraListSkeleton() {
  return (
    <ul className={styles.list} aria-busy>
      {[0, 1, 2].map((i) => (
        <li key={i} className={styles.row}>
          <span className={`${styles.mark} ${styles.shimmer}`} />
          <span className={`${styles.bar} ${styles.shimmer}`} />
        </li>
      ))}
    </ul>
  )
}
