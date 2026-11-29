import styles from './Button.module.css'

/** variant: 'primary' | 'ghost'. Pass `kbd` to show a keyboard hint inside the button. */
export function Button({ variant = 'primary', kbd, loading = false, disabled = false, children, className = '', ...props }) {
  return (
    <button className={`${styles.button} ${styles[variant]} ${className}`} disabled={loading || disabled} {...props}>
      {children}
      {kbd && <kbd className={styles.kbd}>{kbd}</kbd>}
    </button>
  )
}
