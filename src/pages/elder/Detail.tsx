import { Suspense } from 'react'
import { Spin } from 'antd'

export default function ElderDetail() {
  return (
    <Suspense fallback={<Spin size="large" style={{ display: 'block', margin: '50px auto' }} />}>
      <div>
        <h1>长者详情</h1>
        <p>长者详情页面（待开发）</p>
      </div>
    </Suspense>
  )
}
