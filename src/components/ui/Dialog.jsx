import { useEffect, useRef } from 'react'
import styles from './Dialog.module.css'

/**
 * Modal built on the native <dialog>: focus trapping, Esc to close and
 * the backdrop come from the browser. Clicking the backdrop also closes it.
 */
export function Dialog({ open, onClose, title, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="dialog-title"
    >
      <h2 id="dialog-title" className={styles.title}>{title}</h2>
      {children}
    </dialog>
  )
}
