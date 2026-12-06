import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createBora, listBoras, updateBora } from './api.js'

const boraKeys = { all: ['boras'] }

export function useBoras() {
  return useQuery({ queryKey: boraKeys.all, queryFn: listBoras })
}

/** One Bora, read from the list (data is undefined if no Bora has that id). */
export function useBora(id) {
  return useQuery({
    queryKey: boraKeys.all,
    queryFn: listBoras,
    select: (boras) => boras.find((bora) => bora.id === id) ?? null,
  })
}

/** Creating a Bora refreshes the list. */
export function useCreateBora() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createBora,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: boraKeys.all }),
  })
}

/** Saving a Bora's settings refreshes the list; stays pending until the fresh data is in. */
export function useUpdateBora(id) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (changes) => updateBora(id, changes),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: boraKeys.all }),
  })
}
