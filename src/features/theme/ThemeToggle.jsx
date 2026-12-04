import { THEMES } from '../../constants/theme.js'
import { ICON } from '../../constants/ui.js'
import { useTheme } from './useTheme.js'
import styles from './ThemeToggle.module.css'

/** Segmented System / Light / Dark switch. */
export function ThemeToggle() {
  const [preference, setPreference] = useTheme()

  return (
    <div className={styles.toggle} role="radiogroup" aria-label="Theme">
      {THEMES.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          role="radio"
          aria-checked={preference === id}
          aria-label={label}
          title={label}
          className={styles.option}
          onClick={() => setPreference(id)}
        >
          <Icon {...ICON.xs} />
        </button>
      ))}
    </div>
  )
}
