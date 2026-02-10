import { Suspense } from 'react'
import { Spin } from 'antd'

export default function FinanceBill() {
  return (
    <Suspense fallback={<Spin size="large" style={{ display: 'block', margin: '50px auto' }} />}>
      <div>
        <h1>账单管理</h1>
        <p>账单管理页面（待开发）</p>
      </div>
    </Suspense>
  )
}
