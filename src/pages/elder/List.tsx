import { PageContainer, ProTable } from '@/components'
import { Button, Tag, Space } from 'antd'
import { EditOutlined, EyeOutlined, QrcodeOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { useTable } from '@/hooks'
import { elderApi } from '@/api/services'
import { ELDER_STATUS_NAMES } from '@/constants'
import type { Elder } from '@/mock/elder'
import type { ColumnsType } from 'antd/es/table'

export default function ElderList() {
  const navigate = useNavigate()
  const { data, pagination, loading, handleTableChange, handleSearch, handleReset } = useTable<Elder>({
    queryKey: ['elders'],
    queryFn: elderApi.getList,
  })

  const columns: ColumnsType<Elder> = [
    {
      title: '姓名',
      dataIndex: 'name',
      key: 'name',
      width: 120,
    },
    {
      title: '身份证号',
      dataIndex: 'idCard',
      key: 'idCard',
      width: 180,
    },
    {
      title: '性别',
      dataIndex: 'gender',
      key: 'gender',
      width: 80,
      render: (gender) => gender === 'male' ? '男' : '女',
    },
    {
      title: '年龄',
      dataIndex: 'age',
      key: 'age',
      width: 80,
    },
    {
      title: '联系电话',
      dataIndex: 'phone',
      key: 'phone',
      width: 120,
    },
    {
      title: '房间号',
      dataIndex: 'roomNumber',
      key: 'roomNumber',
      width: 100,
    },
    {
      title: '床位号',
      dataIndex: 'bedNumber',
      key: 'bedNumber',
      width: 100,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status) => (
        <Tag color={status === 'active' ? 'green' : 'default'}>
          {ELDER_STATUS_NAMES[status] || status}
        </Tag>
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      fixed: 'right',
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => navigate(`/elder/${record.id}`)}
          >
            查看
          </Button>
          <Button
            type="link"
            size="small"
            icon={<EditOutlined />}
            onClick={() => console.log('编辑', record.id)}
          >
            编辑
          </Button>
          <Button
            type="link"
            size="small"
            icon={<QrcodeOutlined />}
            onClick={() => console.log('二维码', record.qrCode)}
          >
            二维码
          </Button>
        </Space>
      ),
    },
  ]

  return (
    <PageContainer
      title="长者管理"
      extra={
        <Button type="primary" onClick={() => console.log('新建长者')}>
          新建长者
        </Button>
      }
    >
      <ProTable<Elder>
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
        onCreate={() => console.log('新建')}
        onRefresh={handleReset}
      />
    </PageContainer>
  )
}
