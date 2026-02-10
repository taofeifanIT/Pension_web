import { lazy } from 'react'

// 懒加载页面组件
const Dashboard = lazy(() => import('@/pages/dashboard'))
const ElderList = lazy(() => import('@/pages/elder/List'))
const ElderDetail = lazy(() => import('@/pages/elder/Detail'))
const TaskCenter = lazy(() => import('@/pages/task/Center'))
const WorkflowList = lazy(() => import('@/pages/workflow/List'))
const WorkflowDesigner = lazy(() => import('@/pages/workflow/Designer'))
const ReportList = lazy(() => import('@/pages/report/List'))
const ReportDesigner = lazy(() => import('@/pages/report/Designer'))
const FinanceAccount = lazy(() => import('@/pages/finance/Account'))
const FinanceBill = lazy(() => import('@/pages/finance/Bill'))
const UserList = lazy(() => import('@/pages/user/List'))
const RoleList = lazy(() => import('@/pages/user/Role'))
const DocumentList = lazy(() => import('@/pages/document/List'))
const NotificationList = lazy(() => import('@/pages/notification/List'))

export interface RouteConfig {
  path: string
  element: React.ReactElement
  title?: string
  icon?: string
  children?: RouteConfig[]
}

export const routes: RouteConfig[] = [
  {
    path: '/dashboard',
    element: <Dashboard />,
    title: '工作台',
    icon: 'DashboardOutlined',
  },
  {
    path: '/elder',
    element: <ElderList />,
    title: '长者管理',
    icon: 'UserOutlined',
  },
  {
    path: '/elder/:id',
    element: <ElderDetail />,
  },
  {
    path: '/task',
    element: <TaskCenter />,
    title: '任务中心',
    icon: 'CheckCircleOutlined',
  },
  {
    path: '/workflow',
    element: <WorkflowList />,
    title: '流程审批',
    icon: 'ApartmentOutlined',
  },
  {
    path: '/workflow/designer/:id?',
    element: <WorkflowDesigner />,
  },
  {
    path: '/report',
    element: <ReportList />,
    title: '报表中心',
    icon: 'BarChartOutlined',
  },
  {
    path: '/report/designer/:id?',
    element: <ReportDesigner />,
  },
  {
    path: '/finance',
    element: <FinanceAccount />,
    title: '财务管理',
    icon: 'DollarOutlined',
  },
  {
    path: '/finance/bill',
    element: <FinanceBill />,
  },
  {
    path: '/user',
    element: <UserList />,
    title: '用户管理',
    icon: 'TeamOutlined',
  },
  {
    path: '/user/role',
    element: <RoleList />,
  },
  {
    path: '/document',
    element: <DocumentList />,
    title: '文档管理',
    icon: 'FileTextOutlined',
  },
  {
    path: '/notification',
    element: <NotificationList />,
    title: '通知公告',
    icon: 'BellOutlined',
  },
]
