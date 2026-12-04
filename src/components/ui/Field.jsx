import { useId } from 'react'
import styles from './Field.module.css'

/** Labelled text input or textarea (multiline) with an optional hint and character counter. */
export function Field({ label, hint, optional, multiline, maxLength, value, ...props }) {
  const id = useId()
  const Control = multiline ? 'textarea' : 'input'
  const nearLimit = maxLength && value.length > maxLength * 0.8

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {optional && <span className={styles.optional}>Optional</span>}
      </label>
      <Control id={id} className={styles.control} maxLength={maxLength} value={value} rows={multiline ? 3 : undefined} {...props} />
      {(hint || nearLimit) && (
        <div className={styles.meta}>
          <span>{hint}</span>
          {nearLimit && <span>{value.length}/{maxLength}</span>}
        </div>
      )}
    </div>
  )
}
