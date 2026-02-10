import { Spin } from 'antd'
import { LoadingOutlined } from '@ant-design/icons'

interface PageLoadingProps {
  tip?: string
  size?: 'small' | 'default' | 'large'
}

export function PageLoading({ tip = '加载中...', size = 'large' }: PageLoadingProps) {
  return (
    <div className="flex h-full min-h-[400px] items-center justify-center">
      <Spin size={size} tip={tip} indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />} />
    </div>
  )
}
