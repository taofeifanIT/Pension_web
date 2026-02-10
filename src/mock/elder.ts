import type { PaginationResponse } from '@/api/types'

export interface Elder {
  id: string
  name: string
  idCard: string
  gender: 'male' | 'female'
  age: number
  phone: string
  roomNumber: string
  bedNumber: string
  status: 'active' | 'discharged' | 'deceased'
  admissionDate: string
  qrCode: string
}

// Mock长者列表
export const mockElderList = (params: {
  page?: number
  pageSize?: number
  keyword?: string
}): Promise<PaginationResponse<Elder>> => {
  const { page = 1, pageSize = 20, keyword = '' } = params

  const mockData: Elder[] = Array.from({ length: 100 }, (_, i) => ({
    id: String(i + 1),
    name: `长者${i + 1}`,
    idCard: `11010119900101${String(1000 + i).slice(-4)}`,
    gender: i % 2 === 0 ? 'male' : 'female',
    age: 65 + (i % 30),
    phone: `138${String(10000000 + i).slice(-8)}`,
    roomNumber: `A${Math.floor(i / 2) + 1}0${(i % 2) + 1}`,
    bedNumber: `${(i % 2) + 1}`,
    status: i % 10 === 0 ? 'discharged' : 'active',
    admissionDate: `2023-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
    qrCode: `QR_ELDER_${i + 1}`,
  }))

  const filtered = keyword
    ? mockData.filter(
        (item) =>
          item.name.includes(keyword) ||
          item.idCard.includes(keyword) ||
          item.phone.includes(keyword),
      )
    : mockData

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

// Mock获取单个长者
export const mockGetElder = (id: string): Promise<Elder> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const elder: Elder = {
        id,
        name: `长者${id}`,
        idCard: `11010119900101${id.padStart(4, '0')}`,
        gender: 'male',
        age: 75,
        phone: '13800138000',
        roomNumber: 'A101',
        bedNumber: '1',
        status: 'active',
        admissionDate: '2023-01-01',
        qrCode: `QR_ELDER_${id}`,
      }
      resolve(elder)
    }, 300)
  })
}
