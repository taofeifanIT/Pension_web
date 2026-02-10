import { ReactNode } from 'react'
import { Card } from 'antd'
import { cn } from '@/utils'

interface PageContainerProps {
  title?: string
  extra?: ReactNode
  children: ReactNode
  className?: string
  loading?: boolean
}

export function PageContainer({
  title,
  extra,
  children,
  className,
  loading = false,
}: PageContainerProps) {
  return (
    <div className={cn('page-container', className)}>
      {(title || extra) && (
        <div className="mb-4 flex items-center justify-between">
          {title && <h1 className="text-2xl font-semibold">{title}</h1>}
          {extra && <div>{extra}</div>}
        </div>
      )}
      <Card loading={loading}>{children}</Card>
    </div>
  )
}
