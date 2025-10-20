import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Person } from '@/types'
import { updatePerson  } from '@/lib/api'

export const useTableMutations = () => {
  const queryClient = useQueryClient()

  const updatePersonMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<Person> }) => {
      return await updatePerson(id, updates)
    },
    onSuccess: (updatedPerson, variables) => {
      queryClient.setQueriesData(
        { queryKey: ['tableData'] },
        (oldData) => {
          if (!oldData || typeof oldData !== 'object' || !('pages' in oldData)) return oldData
          
          const infiniteData = oldData as { pages: Array<{ data: Person[] }> }
          
          return {
            ...infiniteData,
            pages: infiniteData.pages.map((page) => ({
              ...page,
              data: page.data.map((person: Person) => 
                person.id === variables.id 
                  ? { ...person, ...variables.updates }
                  : person
              )
            }))
          }
        }
      )
    },
    onError: () => {
      // Invalidate and refetch on error to ensure consistency
      queryClient.invalidateQueries({ queryKey: ['tableData'] })
    }
  })

  return {
    updatePerson: updatePersonMutation.mutate,
    updatePersonAsync: updatePersonMutation.mutateAsync,
    isUpdating: updatePersonMutation.isPending,
    error: updatePersonMutation.error
  }
}