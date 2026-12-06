import { useSyncExternalStore } from 'react'

const query = window.matchMedia('(prefers-reduced-motion: reduce)')
const subscribe = (onChange) => {
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

/** True when the OS asks for less motion; animations that only decorate should stop. */
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => query.matches)
}
