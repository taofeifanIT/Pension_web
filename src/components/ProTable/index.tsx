import { Table, TableProps, Button, Space } from 'antd'
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons'
import { useMemo } from 'react'
import type { ColumnsType } from 'antd/es/table'

export interface ProTableProps<T> extends Omit<TableProps<T>, 'columns'> {
  columns: ColumnsType<T>
  onCreate?: () => void
  onRefresh?: () => void
  headerTitle?: string
  toolBarRender?: () => React.ReactNode
}

export function ProTable<T extends Record<string, any>>({
  columns,
  onCreate,
  onRefresh,
  headerTitle,
  toolBarRender,
  ...tableProps
}: ProTableProps<T>) {
  const toolbar = useMemo(() => {
    if (toolBarRender) {
      return toolBarRender()
    }
    return (
      <Space>
        {onRefresh && (
          <Button icon={<ReloadOutlined />} onClick={onRefresh}>
            刷新
          </Button>
        )}
        {onCreate && (
          <Button type="primary" icon={<PlusOutlined />} onClick={onCreate}>
            新建
          </Button>
        )}
      </Space>
    )
  }, [onCreate, onRefresh, toolBarRender])

  return (
    <div>
      {(headerTitle || toolbar) && (
        <div className="mb-4 flex items-center justify-between">
          {headerTitle && <h2 className="text-lg font-medium">{headerTitle}</h2>}
          {toolbar && <div>{toolbar}</div>}
        </div>
      )}
      <Table<T>
        columns={columns}
        rowKey="id"
        pagination={{
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total) => `共 ${total} 条`,
          pageSizeOptions: ['10', '20', '50', '100'],
          defaultPageSize: 20,
        }}
        {...tableProps}
      />
    </div>
  )
}
