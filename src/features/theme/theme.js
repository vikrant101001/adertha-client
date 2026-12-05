import { DEFAULT_THEME, THEME_STORAGE_KEY, THEMES } from '../../constants/theme.js'

const darkQuery = window.matchMedia('(prefers-color-scheme: dark)')

/** The saved choice: 'system' | 'light' | 'dark'. */
export function getThemePreference() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY)
    return THEMES.some((t) => t.id === saved) ? saved : DEFAULT_THEME
  } catch {
    return DEFAULT_THEME
  }
}

export function saveThemePreference(preference) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, preference)
  } catch {
    // storage unavailable: the choice just won't survive a restart
  }
}

/** Sets <html data-theme="light|dark">; tokens.css picks the colours from it. */
export function applyTheme(preference) {
  const resolved = preference === 'system' ? (darkQuery.matches ? 'dark' : 'light') : preference
  document.documentElement.dataset.theme = resolved
}

/** Re-applies 'system' when the OS switches between light and dark. Returns an unsubscribe function. */
export function onSystemThemeChange(callback) {
  darkQuery.addEventListener('change', callback)
  return () => darkQuery.removeEventListener('change', callback)
}
