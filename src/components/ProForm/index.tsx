import { Form, FormProps, Button, Space } from 'antd'
import { z } from 'zod'
import { ReactNode } from 'react'

export interface ProFormProps<T extends z.ZodType> extends Omit<FormProps, 'onFinish'> {
  schema?: T
  onSubmit: (values: z.infer<T>) => Promise<void> | void
  children: ReactNode
  submitText?: string
  cancelText?: string
  onCancel?: () => void
  loading?: boolean
}

export function ProForm<T extends z.ZodType>({
  schema,
  onSubmit,
  children,
  submitText = '提交',
  cancelText = '取消',
  onCancel,
  loading = false,
  ...formProps
}: ProFormProps<T>) {
  const handleSubmit = async (values: any) => {
    try {
      // 如果提供了schema，进行验证
      if (schema) {
        const validated = schema.parse(values)
        await onSubmit(validated)
      } else {
        await onSubmit(values)
      }
    } catch (error) {
      console.error('Form submit error:', error)
      throw error
    }
  }

  return (
    <Form
      {...formProps}
      onFinish={handleSubmit}
      layout="vertical"
    >
      {children}
      <Form.Item>
        <Space>
          <Button type="primary" htmlType="submit" loading={loading}>
            {submitText}
          </Button>
          {onCancel && (
            <Button onClick={onCancel}>{cancelText}</Button>
          )}
        </Space>
      </Form.Item>
    </Form>
  )
}
