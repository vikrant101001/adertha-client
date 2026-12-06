import { Navigate, Route, Routes } from 'react-router'
import { ROUTE_PATTERNS, ROUTES } from '../constants/routes.js'
import { BorasPage } from '../features/boras/BorasPage.jsx'
import { BoraPage } from '../features/bora/BoraPage.jsx'
import { BoraSettingsPage } from '../features/bora/BoraSettingsPage.jsx'
import { SidebarLayout } from './layouts/SidebarLayout.jsx'

// Top-level screens sit in the sidebar layout; a Bora's own pages bring their FocusLayout.
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<SidebarLayout />}>
        <Route path={ROUTE_PATTERNS.boras} element={<BorasPage />} />
      </Route>
      <Route path={ROUTE_PATTERNS.bora} element={<BoraPage />} />
      <Route path={ROUTE_PATTERNS.boraSettings} element={<BoraSettingsPage />} />
      <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
    </Routes>
  )
}
