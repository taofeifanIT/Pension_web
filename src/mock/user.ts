import type { PaginationResponse } from '@/api/types'

export interface User {
  id: string
  username: string
  realName: string
  phone: string
  email: string
  role: string
  department: string
  status: 'active' | 'inactive' | 'locked'
  createdAt: string
}

// Mock用户列表
export const mockUserList = (params: {
  page?: number
  pageSize?: number
  keyword?: string
  role?: string
}): Promise<PaginationResponse<User>> => {
  const { page = 1, pageSize = 20, keyword = '', role } = params

  const roles = ['admin', 'manager', 'caregiver', 'medical', 'finance', 'hr', 'logistics']
  const departments = ['行政部', '护理部', '医疗部', '财务部', '人事部', '后勤部']

  const mockData: User[] = Array.from({ length: 100 }, (_, i) => ({
    id: String(i + 1),
    username: `user${i + 1}`,
    realName: `用户${i + 1}`,
    phone: `138${String(10000000 + i).slice(-8)}`,
    email: `user${i + 1}@example.com`,
    role: roles[i % roles.length],
    department: departments[i % departments.length],
    status: i % 10 === 0 ? 'inactive' : 'active',
    createdAt: `2023-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
  }))

  let filtered = mockData
  if (keyword) {
    filtered = filtered.filter(
      (item) =>
        item.username.includes(keyword) ||
        item.realName.includes(keyword) ||
        item.phone.includes(keyword),
    )
  }
  if (role) {
    filtered = filtered.filter((item) => item.role === role)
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
