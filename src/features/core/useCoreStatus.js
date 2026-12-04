import { useQuery } from '@tanstack/react-query'
import { CORE } from '../../constants/config.js'
import { request } from '../../lib/api.js'

/**
 * Health of the core. Used by CoreGate (wait for startup) and CoreStatus (online dot).
 * Both share this one query, so it's a single request no matter how many components use it.
 */
export function useCoreStatus() {
  return useQuery({
    queryKey: ['core-status'],
    queryFn: () => request('/api/status'),
    retry: true, // keep trying while the core boots
    retryDelay: CORE.retryDelayMs,
    refetchInterval: CORE.pollIntervalMs,
  })
}
