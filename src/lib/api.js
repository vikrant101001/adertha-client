import { CORE } from '../constants/config.js'

// Single place that talks HTTP to the Adertha core.
// The desktop shell passes the core's port as ?core=PORT; dev uses the default.
const port = new URLSearchParams(window.location.search).get('core') ?? CORE.defaultPort
export const CORE_URL = `http://127.0.0.1:${port}`

/** Error carrying the core's RFC 9457 Problem Details body (status, title, detail). */
export class ApiError extends Error {
  constructor(status, problem) {
    super(problem?.detail ?? `Request failed (${status})`)
    this.status = status
    this.problem = problem
  }
}

export async function request(path, { method = 'GET', body } = {}) {
  const res = await fetch(`${CORE_URL}${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = res.status === 204 ? null : await res.json().catch(() => null)
  if (!res.ok) throw new ApiError(res.status, data)
  return data
}
