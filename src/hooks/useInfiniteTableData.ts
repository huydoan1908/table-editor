import { useInfiniteQuery } from '@tanstack/react-query'
import { fetchPaginatedData, searchData } from '@/lib/api'
import { DataResponse } from '@/types'

export const useInfiniteTableData = (searchQuery?: string) => {
  return useInfiniteQuery<DataResponse, Error>({
    queryKey: ['tableData', searchQuery],
    queryFn: ({ pageParam = 0 }) => {
      if (searchQuery) {
        return searchData(searchQuery, pageParam as number)
      }
      return fetchPaginatedData(pageParam as number)
    },
    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage.hasMore) return undefined
      return allPages.length
    },
    initialPageParam: 0,
  })
}