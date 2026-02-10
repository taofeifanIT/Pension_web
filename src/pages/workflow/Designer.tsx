import { Suspense } from 'react'
import { Spin } from 'antd'

export default function WorkflowDesigner() {
  return (
    <Suspense fallback={<Spin size="large" style={{ display: 'block', margin: '50px auto' }} />}>
      <div>
        <h1>流程设计器</h1>
        <p>流程设计器页面（待开发）</p>
      </div>
    </Suspense>
  )
}
