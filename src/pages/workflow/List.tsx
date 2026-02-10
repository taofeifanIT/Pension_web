import { Suspense } from 'react'
import { Spin } from 'antd'

export default function WorkflowList() {
  return (
    <Suspense fallback={<Spin size="large" style={{ display: 'block', margin: '50px auto' }} />}>
      <div>
        <h1>流程审批</h1>
        <p>流程审批列表页面（待开发）</p>
      </div>
    </Suspense>
  )
}
