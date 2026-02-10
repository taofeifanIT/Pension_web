import { Suspense } from 'react'
import { Spin } from 'antd'

export default function ReportList() {
  return (
    <Suspense fallback={<Spin size="large" style={{ display: 'block', margin: '50px auto' }} />}>
      <div>
        <h1>报表中心</h1>
        <p>报表列表页面（待开发）</p>
      </div>
    </Suspense>
  )
}
