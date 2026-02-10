import { apiClient } from '../client'
import type { ApiResponse, PaginationResponse, QueryParams } from '../types'
import type { User } from '@/mock/user'

// 是否使用Mock数据
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true' || !import.meta.env.VITE_API_BASE_URL

export const userApi = {
  // 获取用户列表
  getList: async (params: QueryParams & { role?: string }) => {
    if (USE_MOCK) {
      const { mockUserList } = await import('@/mock/user')
      return mockUserList({
        page: params.page,
        pageSize: params.pageSize,
        keyword: params.keyword,
        role: params.role,
      })
    }
    return apiClient.get<PaginationResponse<User>>('/users', { params })
  },

  // 获取单个用户
  getDetail: async (id: string) => {
    if (USE_MOCK) {
      // Mock实现
      return Promise.resolve({
        id,
        username: `user${id}`,
        realName: `用户${id}`,
        phone: '13800138000',
        email: `user${id}@example.com`,
        role: 'caregiver',
        department: '护理部',
        status: 'active' as const,
        createdAt: new Date().toISOString(),
      } as User)
    }
    return apiClient.get<ApiResponse<User>>(`/users/${id}`)
  },

  // 创建用户
  create: async (data: Partial<User>) => {
    if (USE_MOCK) {
      return Promise.resolve({ ...data, id: String(Date.now()) } as User)
    }
    return apiClient.post<ApiResponse<User>>('/users', data)
  },

  // 更新用户
  update: async (id: string, data: Partial<User>) => {
    if (USE_MOCK) {
      return Promise.resolve({ ...data, id } as User)
    }
    return apiClient.put<ApiResponse<User>>(`/users/${id}`, data)
  },

  // 删除用户
  delete: async (id: string) => {
    if (USE_MOCK) {
      return Promise.resolve()
    }
    return apiClient.delete<ApiResponse>(`/users/${id}`)
  },
}
