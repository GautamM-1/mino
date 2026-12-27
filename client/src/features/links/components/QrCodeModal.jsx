import { useRef } from 'react'
import { Download } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { CopyButton } from '@/components/common/CopyButton'
import { Button, Modal } from '@/components/ui'
import { buildShortUrl } from '@/utils/formatters'

export function QrCodeModal({ link, isOpen, onClose }) {
  const svgWrapperRef = useRef(null)

  if (!link) return null

  const shortUrl = buildShortUrl(link.shortCode)

  const handleDownloadSvg = () => {
    const svgEl = svgWrapperRef.current?.querySelector('svg')
    if (!svgEl) return
    const serializer = new XMLSerializer()
    const source = serializer.serializeToString(svgEl)
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${link.shortCode}-qr.svg`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="QR Code"
      description={`Scan to open /${link.shortCode}`}
    >
      <div className="flex flex-col items-center gap-4">
        <div
          ref={svgWrapperRef}
          className="rounded-xl bg-white p-4 border border-[var(--border-subtle)] shadow-xs"
        >
          <QRCodeSVG value={shortUrl} size={184} level="M" />
        </div>

        <div className="w-full code-surface rounded-lg px-3 py-2 text-center text-xs text-[var(--text-secondary)] truncate">
          {shortUrl}
        </div>

        <div className="flex w-full gap-2">
          <CopyButton text={shortUrl} label="Copy URL" className="flex-1" size="md" />
          <Button
            variant="primary"
            size="md"
            className="flex-1"
            leftIcon={<Download className="h-4 w-4" />}
            onClick={handleDownloadSvg}
          >
            Download SVG
          </Button>
        </div>
      </div>
    </Modal>
  )
}
