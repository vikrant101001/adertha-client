import { Layers } from 'lucide-react'
import { ROUTES } from './routes.js'

export const APP_NAME = 'Adertha'

/** Sidebar navigation. Add a screen here and it appears in the sidebar. */
export const NAV_ITEMS = [
  { id: 'boras', label: 'Boras', icon: Layers, to: ROUTES.boras },
]

export const CORE_STATUS_TEXT = {
  starting: 'Waking the core…',
  online: 'Core online',
  onlineHint: 'Adertha core is running',
  offline: 'Reconnecting…',
  offlineHint: 'Trying to reach the Adertha core',
}
