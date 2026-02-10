import { Modal, Button, message } from 'antd'
import { QrcodeOutlined } from '@ant-design/icons'
import { useState } from 'react'

interface QRCodeScannerProps {
  onScan: (result: string) => void
  title?: string
}

export function QRCodeScanner({ onScan, title = '扫描二维码' }: QRCodeScannerProps) {
  const [open, setOpen] = useState(false)

  const handleScan = () => {
    // TODO: 集成真实的二维码扫描库（如 html5-qrcode）
    // 这里先用模拟数据
    const mockResult = `QR_CODE_${Date.now()}`
    message.success('扫描成功')
    onScan(mockResult)
    setOpen(false)
  }

  return (
    <>
      <Button icon={<QrcodeOutlined />} onClick={() => setOpen(true)}>
        扫描二维码
      </Button>
      <Modal
        title={title}
        open={open}
        onCancel={() => setOpen(false)}
        footer={null}
        width={400}
      >
        <div className="flex flex-col items-center justify-center p-8">
          <div className="mb-4 h-64 w-64 border-2 border-dashed border-gray-300 flex items-center justify-center">
            <p className="text-gray-400">二维码扫描区域</p>
            <p className="text-sm text-gray-400 mt-2">（待集成真实扫描功能）</p>
          </div>
          <Button type="primary" onClick={handleScan}>
            模拟扫描
          </Button>
        </div>
      </Modal>
    </>
  )
}
