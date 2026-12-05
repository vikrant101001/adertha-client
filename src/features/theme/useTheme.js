import { useEffect, useState } from 'react'
import { applyTheme, getThemePreference, onSystemThemeChange, saveThemePreference } from './theme.js'

export function useTheme() {
  const [preference, setPreference] = useState(getThemePreference)

  useEffect(() => {
    applyTheme(preference)
    saveThemePreference(preference)
    if (preference !== 'system') return
    return onSystemThemeChange(() => applyTheme('system'))
  }, [preference])

  return [preference, setPreference]
}
