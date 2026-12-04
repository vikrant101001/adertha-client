// Desktop shell settings. The UI's own constants live in src/constants/.

export const WINDOW = {
  width: 1100,
  height: 720,
  minWidth: 720,
  minHeight: 480,
}

// The packaged UI is served from this origin; the core's CORS allows exactly it.
export const APP_SCHEME = 'app'
export const APP_URL = `${APP_SCHEME}://adertha/`

// Vite dev server, used with `electron . --dev`.
export const DEV_UI_URL = 'http://localhost:5173/'

export const LOCALHOST = '127.0.0.1'
