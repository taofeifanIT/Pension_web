import { apiClient } from '../client'
import type { ApiResponse, PaginationResponse, QueryParams } from '../types'
import type { Task } from '@/mock/task'

// 是否使用Mock数据
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true' || !import.meta.env.VITE_API_BASE_URL

export const taskApi = {
  // 获取任务列表
  getList: async (params: QueryParams & { status?: string; caregiverId?: string }) => {
    if (USE_MOCK) {
      const { mockTaskList } = await import('@/mock/task')
      return mockTaskList({
        page: params.page,
        pageSize: params.pageSize,
        status: params.status,
        caregiverId: params.caregiverId,
      })
    }
    return apiClient.get<PaginationResponse<Task>>('/tasks', { params })
  },

  // 获取单个任务
  getDetail: async (id: string) => {
    if (USE_MOCK) {
      // Mock实现
      return Promise.resolve({
        id,
        elderId: '1',
        elderName: '长者1',
        caregiverId: '1',
        caregiverName: '护理员1',
        serviceItem: '穿衣',
        taskName: '穿衣 - 长者1',
        scheduledTime: new Date().toISOString(),
        status: 'pending' as const,
        priority: 'normal' as const,
        qrCode: `QR_TASK_${id}`,
      } as Task)
    }
    return apiClient.get<ApiResponse<Task>>(`/tasks/${id}`)
  },

  // 执行任务
  execute: async (id: string, data: { startTime?: string; endTime?: string; notes?: string }) => {
    if (USE_MOCK) {
      return Promise.resolve()
    }
    return apiClient.post<ApiResponse>(`/tasks/${id}/execute`, data)
  },

  // 完成任务
  complete: async (id: string, data: { notes?: string; photos?: string[] }) => {
    if (USE_MOCK) {
      return Promise.resolve()
    }
    return apiClient.post<ApiResponse>(`/tasks/${id}/complete`, data)
  },
}
