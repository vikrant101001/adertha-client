import { request } from '../../lib/api.js'

export const listBoras = () => request('/api/boras')

/** bora: { name, vision?, description? } */
export const createBora = (bora) => request('/api/boras', { method: 'POST', body: bora })

/** changes: { vision?, description? } */
export const updateBora = (id, changes) => request(`/api/boras/${id}`, { method: 'PATCH', body: changes })
