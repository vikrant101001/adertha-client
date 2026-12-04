import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { QUERY } from '../constants/config.js'

// Server state (data from the core) lives in TanStack Query: caching, loading/error states, refetching.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: QUERY.retries, staleTime: QUERY.staleTimeMs },
  },
})

export function Providers({ children }) {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}
