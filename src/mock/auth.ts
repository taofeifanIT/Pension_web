import type { LoginResponse } from '@/api/services/auth'

// Mock登录响应
export const mockLogin = (username: string, password: string): Promise<LoginResponse> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === 'admin' && password === '123456') {
        resolve({
          user: {
            id: '1',
            username: 'admin',
            realName: '管理员',
            role: 'admin',
            permissions: ['*'], // 所有权限
          },
          token: 'mock_token_' + Date.now(),
        })
      } else {
        reject(new Error('用户名或密码错误'))
      }
    }, 1000)
  })
}

// Mock获取当前用户
export const mockGetCurrentUser = (): Promise<LoginResponse['user']> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: '1',
        username: 'admin',
        realName: '管理员',
        role: 'admin',
        permissions: ['*'],
      })
    }, 500)
  })
}
