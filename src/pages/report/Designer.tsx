import { Suspense } from 'react'
import { Spin } from 'antd'

export default function ReportDesigner() {
  return (
    <Suspense fallback={<Spin size="large" style={{ display: 'block', margin: '50px auto' }} />}>
      <div>
        <h1>报表设计器</h1>
        <p>报表设计器页面（待开发）</p>
      </div>
    </Suspense>
  )
}
