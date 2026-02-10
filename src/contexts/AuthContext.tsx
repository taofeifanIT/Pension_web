import { createContext, useContext, useEffect, ReactNode } from 'react'
import { useAuthStore } from '@/stores/authStore'
import { useNavigate } from 'react-router-dom'

interface AuthContextType {
  // 可以在这里添加其他认证相关的方法
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated, token } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    // 可以在这里添加 token 刷新逻辑
    if (token && isAuthenticated) {
      // 验证 token 是否有效
      // 如果无效，清除认证信息并跳转到登录页
    }
  }, [token, isAuthenticated, navigate])

  return <AuthContext.Provider value={{}}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
