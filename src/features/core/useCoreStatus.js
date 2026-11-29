import { useQuery } from '@tanstack/react-query'
import { request } from '../../lib/api.js'

/** Polls the core so the app knows when it is up (startup) and if it goes away. */
export function useCoreStatus() {
  return useQuery({
    queryKey: ['core-status'],
    queryFn: () => request('/api/status'),
    retry: true, // keep trying while the core boots
    retryDelay: 500,
    refetchInterval: 15_000,
  })
}
