import { useCoreStatus } from './useCoreStatus.js'
import { Splash } from './Splash.jsx'

/** Shows the splash until the core has answered once, then renders the app. */
export function CoreGate({ children }) {
  const core = useCoreStatus()
  return core.isPending ? <Splash /> : children
}
