import { useEffect } from 'react'

/** Runs `handler` when `key` is pressed, unless the user is typing or a dialog is open. */
export function useShortcut(key, handler) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key.toLowerCase() !== key || e.ctrlKey || e.metaKey || e.altKey) return
      const t = e.target
      if (t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName)) return
      if (document.querySelector('dialog[open]')) return
      e.preventDefault()
      handler()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [key, handler])
}
