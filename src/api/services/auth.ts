import { apiClient } from '../client'
import type { ApiResponse } from '../types'

export interface LoginParams {
  username: string
  password: string
}

export interface LoginResponse {
  user: {
    id: string
    username: string
    realName: string
    role: string
    avatar?: string
    permissions?: string[]
  }
  token: string
}

// 是否使用Mock数据（当后端未就绪时）
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true' || !import.meta.env.VITE_API_BASE_URL

export const authApi = {
  // 登录
  login: async (params: LoginParams) => {
    if (USE_MOCK) {
      const { mockLogin } = await import('@/mock/auth')
      return mockLogin(params.username, params.password)
    }
    const response = await apiClient.post<ApiResponse<LoginResponse>>('/auth/login', params)
    return response
  },

  // 登出
  logout: async () => {
    if (USE_MOCK) {
      return Promise.resolve()
    }
    return apiClient.post<ApiResponse>('/auth/logout')
  },

  // 获取当前用户信息
  getCurrentUser: async () => {
    if (USE_MOCK) {
      const { mockGetCurrentUser } = await import('@/mock/auth')
      return mockGetCurrentUser()
    }
    return apiClient.get<ApiResponse<LoginResponse['user']>>('/auth/me')
  },

  // 刷新 token
  refreshToken: async () => {
    if (USE_MOCK) {
      return Promise.resolve({ token: 'mock_token_' + Date.now() })
    }
    return apiClient.post<ApiResponse<{ token: string }>>('/auth/refresh')
  },
}
