import { Suspense } from 'react'
import { Spin } from 'antd'

export default function DocumentList() {
  return (
    <Suspense fallback={<Spin size="large" style={{ display: 'block', margin: '50px auto' }} />}>
      <div>
        <h1>文档管理</h1>
        <p>文档列表页面（待开发）</p>
      </div>
    </Suspense>
  )
}
