import { AnimatePresence, motion } from 'motion/react'
import { ExternalLink, QrCode } from 'lucide-react'
import { CopyButton } from '@/components/common/CopyButton'
import { Badge, Button, Card } from '@/components/ui'
import { buildShortUrl, truncateUrl } from '@/utils/formatters'

export function ShortResultCard({ link, onShowQr }) {
  return (
    <AnimatePresence>
      {link && (
        <motion.div
          key={link._id || link.shortCode}
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <Card className="p-4 sm:p-5 border-emerald-500/40 bg-[var(--bg-surface)]/90 backdrop-blur-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <Badge variant="active">201 Created</Badge>
                  <span className="text-xs font-mono text-[var(--text-muted)] truncate">
                    {truncateUrl(link.originalUrl, 48)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={link.shortUrl || buildShortUrl(link.shortCode)}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-base sm:text-lg font-semibold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1.5 break-all"
                  >
                    {link.shortUrl || buildShortUrl(link.shortCode)}
                    <ExternalLink className="h-4 w-4 shrink-0" />
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <CopyButton
                  text={link.shortUrl || buildShortUrl(link.shortCode)}
                  label="Copy URL"
                  size="md"
                  variant="primary"
                />
                <Button
                  size="md"
                  variant="secondary"
                  leftIcon={<QrCode className="h-4 w-4" />}
                  onClick={() => onShowQr(link)}
                >
                  QR
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
