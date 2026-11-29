import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

// Server state (data from the core) lives in TanStack Query: caching, loading/error states, refetching.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 10_000 },
  },
})

export function Providers({ children }) {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}
