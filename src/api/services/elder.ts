import { apiClient } from '../client'
import type { ApiResponse, PaginationResponse, QueryParams } from '../types'
import type { Elder } from '@/mock/elder'

// 是否使用Mock数据
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true' || !import.meta.env.VITE_API_BASE_URL

export const elderApi = {
  // 获取长者列表
  getList: async (params: QueryParams) => {
    if (USE_MOCK) {
      const { mockElderList } = await import('@/mock/elder')
      return mockElderList({
        page: params.page,
        pageSize: params.pageSize,
        keyword: params.keyword,
      })
    }
    return apiClient.get<PaginationResponse<Elder>>('/elders', { params })
  },

  // 获取单个长者
  getDetail: async (id: string) => {
    if (USE_MOCK) {
      const { mockGetElder } = await import('@/mock/elder')
      return mockGetElder(id)
    }
    return apiClient.get<ApiResponse<Elder>>(`/elders/${id}`)
  },

  // 创建长者
  create: async (data: Partial<Elder>) => {
    if (USE_MOCK) {
      return Promise.resolve({ ...data, id: String(Date.now()) } as Elder)
    }
    return apiClient.post<ApiResponse<Elder>>('/elders', data)
  },

  // 更新长者
  update: async (id: string, data: Partial<Elder>) => {
    if (USE_MOCK) {
      return Promise.resolve({ ...data, id } as Elder)
    }
    return apiClient.put<ApiResponse<Elder>>(`/elders/${id}`, data)
  },

  // 删除长者
  delete: async (id: string) => {
    if (USE_MOCK) {
      return Promise.resolve()
    }
    return apiClient.delete<ApiResponse>(`/elders/${id}`)
  },
}
