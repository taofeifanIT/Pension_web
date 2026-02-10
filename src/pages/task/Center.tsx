import { PageContainer, ProTable, QRCodeScanner } from '@/components'
import { Button, Tag, Space, Select } from 'antd'
import { CheckCircleOutlined, QrcodeOutlined } from '@ant-design/icons'
import { useState } from 'react'
import { useTable } from '@/hooks'
import { taskApi } from '@/api/services'
import { TASK_STATUS_NAMES, TASK_PRIORITY_NAMES } from '@/constants'
import type { Task } from '@/mock/task'
import type { ColumnsType } from 'antd/es/table'

export default function TaskCenter() {
  const [statusFilter, setStatusFilter] = useState<string>()

  const { data, pagination, loading, handleTableChange, handleSearch, refetch } = useTable<Task>({
    queryKey: ['tasks'],
    queryFn: (params) => taskApi.getList({ ...params, status: statusFilter }),
  })

  const handleScan = (result: string) => {
    console.log('扫描结果:', result)
    // TODO: 处理扫描结果，执行任务
  }

  const handleExecute = (taskId: string) => {
    console.log('执行任务:', taskId)
    // TODO: 调用执行任务API
  }

  const columns: ColumnsType<Task> = [
    {
      title: '任务名称',
      dataIndex: 'taskName',
      key: 'taskName',
      width: 200,
    },
    {
      title: '长者',
      dataIndex: 'elderName',
      key: 'elderName',
      width: 120,
    },
    {
      title: '护理员',
      dataIndex: 'caregiverName',
      key: 'caregiverName',
      width: 120,
    },
    {
      title: '服务项目',
      dataIndex: 'serviceItem',
      key: 'serviceItem',
      width: 120,
    },
    {
      title: '计划时间',
      dataIndex: 'scheduledTime',
      key: 'scheduledTime',
      width: 180,
      render: (time) => new Date(time).toLocaleString('zh-CN'),
    },
    {
      title: '优先级',
      dataIndex: 'priority',
      key: 'priority',
      width: 100,
      render: (priority) => {
        const colorMap: Record<string, string> = {
          low: 'default',
          normal: 'blue',
          high: 'orange',
          urgent: 'red',
        }
        return (
          <Tag color={colorMap[priority]}>
            {TASK_PRIORITY_NAMES[priority] || priority}
          </Tag>
        )
      },
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status) => {
        const colorMap: Record<string, string> = {
          pending: 'default',
          assigned: 'blue',
          in_progress: 'processing',
          completed: 'success',
          cancelled: 'error',
        }
        return (
          <Tag color={colorMap[status]}>
            {TASK_STATUS_NAMES[status] || status}
          </Tag>
        )
      },
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      fixed: 'right',
      render: (_, record) => (
        <Space>
          {record.status === 'assigned' && (
            <Button
              type="primary"
              size="small"
              icon={<CheckCircleOutlined />}
              onClick={() => handleExecute(record.id)}
            >
              执行
            </Button>
          )}
          <QRCodeScanner onScan={handleScan} />
        </Space>
      ),
    },
  ]

  return (
    <PageContainer
      title="任务中心"
      extra={
        <Space>
          <Select
            placeholder="筛选状态"
            allowClear
            style={{ width: 150 }}
            onChange={(value) => {
              setStatusFilter(value)
              handleSearch({ status: value })
            }}
          >
            {Object.entries(TASK_STATUS_NAMES).map(([key, label]) => (
              <Select.Option key={key} value={key}>
                {label}
              </Select.Option>
            ))}
          </Select>
          <QRCodeScanner onScan={handleScan} />
        </Space>
      }
    >
      <ProTable<Task>
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={{
          current: pagination.page,
          pageSize: pagination.pageSize,
          total: pagination.total,
          onChange: handleTableChange,
        }}
        scroll={{ x: 1200 }}
        onRefresh={refetch}
      />
    </PageContainer>
  )
}
