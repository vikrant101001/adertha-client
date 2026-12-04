import { Monitor, Moon, Sun } from 'lucide-react'

export const THEME_STORAGE_KEY = 'adertha.theme'
export const DEFAULT_THEME = 'system'

/** Options in the theme switcher, in display order. 'system' follows the OS setting. */
export const THEMES = [
  { id: 'system', label: 'System', icon: Monitor },
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Moon },
]
