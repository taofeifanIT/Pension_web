import { Upload, message } from 'antd'
import { UploadOutlined } from '@ant-design/icons'
import type { UploadProps } from 'antd'
import { useState } from 'react'

interface UploadImageProps {
  value?: string
  onChange?: (url: string) => void
  maxSize?: number // MB
  accept?: string
}

export function UploadImage({
  value,
  onChange,
  maxSize = 5,
  accept = 'image/*',
}: UploadImageProps) {
  const [loading, setLoading] = useState(false)

  const uploadProps: UploadProps = {
    name: 'file',
    accept,
    showUploadList: false,
    beforeUpload: (file) => {
      const isValidType = file.type.startsWith('image/')
      if (!isValidType) {
        message.error('只能上传图片文件!')
        return false
      }
      const isLtMaxSize = file.size / 1024 / 1024 < maxSize
      if (!isLtMaxSize) {
        message.error(`图片大小不能超过 ${maxSize}MB!`)
        return false
      }
      return true
    },
    customRequest: async (options) => {
      setLoading(true)
      try {
        // TODO: 实现实际上传逻辑
        // const formData = new FormData()
        // formData.append('file', options.file)
        // const response = await apiClient.post('/upload/image', formData)
        // const url = response.url
        // onChange?.(url)
        
        // Mock: 模拟上传成功
        setTimeout(() => {
          const mockUrl = URL.createObjectURL(options.file as File)
          onChange?.(mockUrl)
          setLoading(false)
          message.success('上传成功')
        }, 1000)
      } catch (error) {
        setLoading(false)
        message.error('上传失败')
        options.onError?.(error as Error)
      }
    },
  }

  return (
    <div>
      {value && (
        <div className="mb-2">
          <img src={value} alt="preview" className="max-h-32 rounded" />
        </div>
      )}
      <Upload {...uploadProps}>
        <Button icon={<UploadOutlined />} loading={loading}>
          上传图片
        </Button>
      </Upload>
    </div>
  )
}
