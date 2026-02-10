import { useQuery, useMutation, useQueryClient, UseQueryOptions, UseMutationOptions } from '@tanstack/react-query'
import { apiClient } from '@/api/client'
import type { ApiResponse, PaginationResponse, QueryParams } from '@/api/types'

// 通用查询 Hook
export function useApiQuery<T>(
  key: string[],
  url: string,
  params?: QueryParams,
  options?: Omit<UseQueryOptions<T>, 'queryKey' | 'queryFn'>,
) {
  return useQuery<T>({
    queryKey: [...key, params],
    queryFn: () => apiClient.get<T>(url, { params }),
    ...options,
  })
}

// 通用分页查询 Hook
export function useApiPagination<T>(
  key: string[],
  url: string,
  params?: QueryParams,
  options?: Omit<UseQueryOptions<PaginationResponse<T>>, 'queryKey' | 'queryFn'>,
) {
  return useQuery<PaginationResponse<T>>({
    queryKey: [...key, params],
    queryFn: () => apiClient.get<PaginationResponse<T>>(url, { params }),
    ...options,
  })
}

// 通用 Mutation Hook
export function useApiMutation<TData = any, TVariables = any>(
  url: string,
  method: 'post' | 'put' | 'delete' = 'post',
  options?: UseMutationOptions<TData, Error, TVariables>,
) {
  const queryClient = useQueryClient()

  return useMutation<TData, Error, TVariables>({
    mutationFn: (data: TVariables) => {
      switch (method) {
        case 'post':
          return apiClient.post<TData>(url, data)
        case 'put':
          return apiClient.put<TData>(url, data)
        case 'delete':
          return apiClient.delete<TData>(url)
        default:
          return apiClient.post<TData>(url, data)
      }
    },
    onSuccess: () => {
      // 自动失效相关查询
      const key = url.split('/').filter(Boolean)
      queryClient.invalidateQueries({ queryKey: key })
    },
    ...options,
  })
}
