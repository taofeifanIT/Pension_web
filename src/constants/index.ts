// 应用常量

// 用户角色
export const USER_ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  CAREGIVER: 'caregiver',
  MEDICAL: 'medical',
  FAMILY: 'family',
  FINANCE: 'finance',
  HR: 'hr',
  LOGISTICS: 'logistics',
} as const

// 用户角色名称映射
export const USER_ROLE_NAMES: Record<string, string> = {
  [USER_ROLES.ADMIN]: '管理员',
  [USER_ROLES.MANAGER]: '院长/主管',
  [USER_ROLES.CAREGIVER]: '护理员',
  [USER_ROLES.MEDICAL]: '医护人员',
  [USER_ROLES.FAMILY]: '家属',
  [USER_ROLES.FINANCE]: '财务',
  [USER_ROLES.HR]: '人事',
  [USER_ROLES.LOGISTICS]: '后勤',
}

// 长者状态
export const ELDER_STATUS = {
  ACTIVE: 'active',
  DISCHARGED: 'discharged',
  DECEASED: 'deceased',
} as const

export const ELDER_STATUS_NAMES: Record<string, string> = {
  [ELDER_STATUS.ACTIVE]: '在住',
  [ELDER_STATUS.DISCHARGED]: '已出院',
  [ELDER_STATUS.DECEASED]: '已故',
}

// 任务状态
export const TASK_STATUS = {
  PENDING: 'pending',
  ASSIGNED: 'assigned',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const

export const TASK_STATUS_NAMES: Record<string, string> = {
  [TASK_STATUS.PENDING]: '待分配',
  [TASK_STATUS.ASSIGNED]: '已分配',
  [TASK_STATUS.IN_PROGRESS]: '进行中',
  [TASK_STATUS.COMPLETED]: '已完成',
  [TASK_STATUS.CANCELLED]: '已取消',
}

// 任务优先级
export const TASK_PRIORITY = {
  LOW: 'low',
  NORMAL: 'normal',
  HIGH: 'high',
  URGENT: 'urgent',
} as const

export const TASK_PRIORITY_NAMES: Record<string, string> = {
  [TASK_PRIORITY.LOW]: '低',
  [TASK_PRIORITY.NORMAL]: '普通',
  [TASK_PRIORITY.HIGH]: '高',
  [TASK_PRIORITY.URGENT]: '紧急',
}

// 用户状态
export const USER_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  LOCKED: 'locked',
} as const

export const USER_STATUS_NAMES: Record<string, string> = {
  [USER_STATUS.ACTIVE]: '正常',
  [USER_STATUS.INACTIVE]: '停用',
  [USER_STATUS.LOCKED]: '锁定',
}
