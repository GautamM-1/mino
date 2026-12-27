import { useRef } from 'react'
import { Download } from 'lucide-react'
import { QRCodeCanvas, QRCodeSVG } from 'qrcode.react'
import { CopyButton } from '@/components/common/CopyButton'
import { Button, Modal } from '@/components/ui'
import { buildShortUrl } from '@/utils/formatters'

function triggerDownload(href, filename) {
  const a = document.createElement('a')
  a.href = href
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
}

export function QrCodeModal({ link, isOpen, onClose }) {
  const svgWrapperRef = useRef(null)
  const canvasWrapperRef = useRef(null)

  if (!link) return null

  const shortUrl = buildShortUrl(link.shortCode)

  const handleDownloadSvg = () => {
    const svgEl = svgWrapperRef.current?.querySelector('svg')
    if (!svgEl) return

    const cloned = svgEl.cloneNode(true)
    cloned.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
    cloned.setAttribute('preserveAspectRatio', 'xMidYMid meet')
    cloned.setAttribute('width', '100%')
    cloned.setAttribute('height', '100%')

    const serializer = new XMLSerializer()
    const source = serializer.serializeToString(cloned)
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    triggerDownload(url, `${link.shortCode}-qr.svg`)
    URL.revokeObjectURL(url)
  }

  const handleDownloadPng = () => {
    const canvas = canvasWrapperRef.current?.querySelector('canvas')
    if (!canvas) return
    const url = canvas.toDataURL('image/png')
    triggerDownload(url, `${link.shortCode}-qr.png`)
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
          <QRCodeSVG value={shortUrl} size={184} level="M" marginSize={2} />
        </div>

        <div ref={canvasWrapperRef} className="hidden" aria-hidden="true">
          <QRCodeCanvas value={shortUrl} size={512} level="M" marginSize={2} />
        </div>

        <div className="w-full code-surface rounded-lg px-3 py-2 text-center text-xs text-[var(--text-secondary)] truncate">
          {shortUrl}
        </div>

        <div className="flex flex-col sm:flex-row w-full gap-2">
          <CopyButton text={shortUrl} label="Copy URL" className="flex-1" size="md" />
          <Button
            variant="primary"
            size="md"
            className="flex-1"
            leftIcon={<Download className="h-4 w-4" />}
            onClick={handleDownloadPng}
          >
            Download PNG
          </Button>
          <Button
            variant="secondary"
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
