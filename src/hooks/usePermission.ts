import { useMemo } from 'react'
import { useAuthStore } from '@/stores/authStore'

export function usePermission() {
  const { user } = useAuthStore()

  const permissions = useMemo(() => {
    return user?.permissions || []
  }, [user])

  const hasPermission = (permission: string): boolean => {
    if (!permissions.length) return false
    return permissions.includes(permission) || permissions.includes('*')
  }

  const hasAnyPermission = (perms: string[]): boolean => {
    return perms.some(perm => hasPermission(perm))
  }

  const hasAllPermissions = (perms: string[]): boolean => {
    return perms.every(perm => hasPermission(perm))
  }

  return {
    permissions,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
  }
}
