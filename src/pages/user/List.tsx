import { Suspense } from 'react'
import { Spin } from 'antd'

export default function UserList() {
  return (
    <Suspense fallback={<Spin size="large" style={{ display: 'block', margin: '50px auto' }} />}>
      <div>
        <h1>用户管理</h1>
        <p>用户列表页面（待开发）</p>
      </div>
    </Suspense>
  )
}
