import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { HashRouter } from 'react-router'
import { QUERY } from '../constants/config.js'

// Server state (data from the core) lives in TanStack Query: caching, loading/error states, refetching.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: QUERY.retries, staleTime: QUERY.staleTimeMs },
  },
})

// Hash routing: works under app:// in the desktop app and keeps ?core=PORT in the URL untouched.
export function Providers({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      <HashRouter>{children}</HashRouter>
    </QueryClientProvider>
  )
}
