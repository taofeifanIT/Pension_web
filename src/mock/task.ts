import type { PaginationResponse } from '@/api/types'

export interface Task {
  id: string
  elderId: string
  elderName: string
  caregiverId: string
  caregiverName: string
  serviceItem: string
  taskName: string
  scheduledTime: string
  status: 'pending' | 'assigned' | 'in_progress' | 'completed' | 'cancelled'
  priority: 'low' | 'normal' | 'high' | 'urgent'
  qrCode: string
}

// Mock任务列表
export const mockTaskList = (params: {
  page?: number
  pageSize?: number
  status?: string
  caregiverId?: string
}): Promise<PaginationResponse<Task>> => {
  const { page = 1, pageSize = 20, status, caregiverId } = params

  const mockData: Task[] = Array.from({ length: 50 }, (_, i) => ({
    id: String(i + 1),
    elderId: String(i % 10 + 1),
    elderName: `长者${i % 10 + 1}`,
    caregiverId: String(i % 5 + 1),
    caregiverName: `护理员${i % 5 + 1}`,
    serviceItem: ['穿衣', '喂饭', '洗澡', '康复训练', '测量血压'][i % 5],
    taskName: `${['穿衣', '喂饭', '洗澡', '康复训练', '测量血压'][i % 5]} - 长者${i % 10 + 1}`,
    scheduledTime: new Date(Date.now() + i * 3600000).toISOString(),
    status: ['pending', 'assigned', 'in_progress', 'completed', 'cancelled'][i % 5] as Task['status'],
    priority: ['low', 'normal', 'high', 'urgent'][i % 4] as Task['priority'],
    qrCode: `QR_TASK_${i + 1}`,
  }))

  let filtered = mockData
  if (status) {
    filtered = filtered.filter((item) => item.status === status)
  }
  if (caregiverId) {
    filtered = filtered.filter((item) => item.caregiverId === caregiverId)
  }

  const start = (page - 1) * pageSize
  const end = start + pageSize
  const items = filtered.slice(start, end)

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        items,
        pagination: {
          page,
          pageSize,
          total: filtered.length,
          totalPages: Math.ceil(filtered.length / pageSize),
        },
      })
    }, 500)
  })
}
