import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createBora, listBoras } from './api.js'

const boraKeys = { all: ['boras'] }

export function useBoras() {
  return useQuery({ queryKey: boraKeys.all, queryFn: listBoras })
}

/** Creating a Bora refreshes the list. */
export function useCreateBora() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createBora,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: boraKeys.all }),
  })
}
