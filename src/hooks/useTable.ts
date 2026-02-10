import { useState, useCallback } from 'react'
import { useQuery } from '@tanstack/react-query'
import type { PaginationParams, QueryParams } from '@/api/types'

export interface UseTableOptions<T> {
  queryKey: string[]
  queryFn: (params: QueryParams) => Promise<{
    items: T[]
    pagination: {
      page: number
      pageSize: number
      total: number
      totalPages: number
    }
  }>
  defaultParams?: Partial<QueryParams>
}

export function useTable<T>({ queryKey, queryFn, defaultParams = {} }: UseTableOptions<T>) {
  const [params, setParams] = useState<QueryParams>({
    page: 1,
    pageSize: 20,
    ...defaultParams,
  })

  const { data, isLoading, refetch } = useQuery({
    queryKey: [...queryKey, params],
    queryFn: () => queryFn(params),
  })

  const handleTableChange = useCallback((page: number, pageSize: number) => {
    setParams((prev) => ({
      ...prev,
      page,
      pageSize,
    }))
  }, [])

  const handleSearch = useCallback((searchParams: Partial<QueryParams>) => {
    setParams((prev) => ({
      ...prev,
      ...searchParams,
      page: 1, // 搜索时重置到第一页
    }))
  }, [])

  const handleReset = useCallback(() => {
    setParams({
      page: 1,
      pageSize: 20,
      ...defaultParams,
    })
  }, [defaultParams])

  return {
    data: data?.items || [],
    pagination: data?.pagination || {
      page: 1,
      pageSize: 20,
      total: 0,
      totalPages: 0,
    },
    loading: isLoading,
    refetch,
    params,
    setParams,
    handleTableChange,
    handleSearch,
    handleReset,
  }
}
