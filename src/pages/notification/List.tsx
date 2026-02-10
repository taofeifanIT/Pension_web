import { Suspense } from 'react'
import { Spin } from 'antd'

export default function NotificationList() {
  return (
    <Suspense fallback={<Spin size="large" style={{ display: 'block', margin: '50px auto' }} />}>
      <div>
        <h1>通知公告</h1>
        <p>通知公告列表页面（待开发）</p>
      </div>
    </Suspense>
  )
}
