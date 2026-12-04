import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Providers } from './app/Providers.jsx'
import { App } from './app/App.jsx'
import { applyTheme, getThemePreference } from './features/theme/theme.js'
import './styles/global.css'

// Apply the saved theme before the first paint, so the app never flashes the wrong theme.
applyTheme(getThemePreference())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Providers>
      <App />
    </Providers>
  </StrictMode>,
)
