import { CoreGate } from '../features/core/CoreGate.jsx'
import { AppRoutes } from './AppRoutes.jsx'

/** The core gate, then whichever layout + page the route picks. */
export function App() {
  return (
    <CoreGate>
      <AppRoutes />
    </CoreGate>
  )
}
