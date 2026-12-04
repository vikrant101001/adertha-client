// Runtime behaviour: timings, retries, ports, keyboard shortcuts.

export const CORE = {
  defaultPort: 8080, // used in the browser/dev; the desktop app passes ?core=PORT
  retryDelayMs: 500, // while the core is starting
  pollIntervalMs: 15_000, // health check once it is up
}

export const QUERY = {
  retries: 1,
  staleTimeMs: 10_000,
}

export const SHORTCUTS = {
  newBora: 'c',
}
