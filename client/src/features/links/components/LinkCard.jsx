import { BarChart3, ExternalLink, Pencil, QrCode, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CopyButton } from '@/components/common/CopyButton'
import { Badge, Button, Card, Switch } from '@/components/ui'
import { buildAnalyticsRoute } from '@/constants/routes'
import {
  buildShortUrl,
  formatCompactNumber,
  formatRelativeTime,
  truncateUrl,
} from '@/utils/formatters'

export function LinkCard({ link, onToggleActive, onEdit, onDelete, onShowQr }) {
  const shortUrl = link.shortUrl || buildShortUrl(link.shortCode)
  const isExpired = link.expiresAt && new Date(link.expiresAt) < new Date()
  const badgeVariant = isExpired ? 'expired' : link.isActive ? 'active' : 'paused'
  const badgeLabel = isExpired ? 'expired' : link.isActive ? 'active' : 'paused'

  return (
    <Card className="p-4 sm:p-5 bg-[var(--bg-surface)]/85 backdrop-blur-sm hover:border-[var(--border-strong)] transition-colors">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              {link.title || link.shortCode}
            </span>
            <Badge variant={badgeVariant}>{badgeLabel}</Badge>
            <span className="text-xs font-mono text-[var(--text-muted)]">
              {formatRelativeTime(link.createdAt)}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={shortUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
            >
              /{link.shortCode}
              <ExternalLink className="h-3 w-3" />
            </a>
            <span className="text-[var(--text-muted)] font-mono text-xs">→</span>
            <a
              href={link.originalUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] truncate max-w-md"
              title={link.originalUrl}
            >
              {truncateUrl(link.originalUrl, 58)}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div className="code-surface rounded-lg px-2.5 py-1 text-xs text-[var(--text-secondary)]">
            <span className="font-semibold text-[var(--text-primary)]">
              {formatCompactNumber(link.clicks)}
            </span>{' '}
            clicks
          </div>

          <Switch
            checked={link.isActive}
            onChange={(next) => onToggleActive(link._id, next)}
            label={`Toggle ${link.shortCode} active status`}
          />

          <CopyButton text={shortUrl} label="Copy" size="sm" />

          <Button
            size="icon"
            variant="ghost"
            aria-label="Show QR code"
            title="QR Code"
            onClick={() => onShowQr(link)}
          >
            <QrCode className="h-4 w-4" />
          </Button>

          <Link to={buildAnalyticsRoute(link._id)} title="View analytics">
            <Button size="icon" variant="ghost" aria-label="View analytics">
              <BarChart3 className="h-4 w-4" />
            </Button>
          </Link>

          <Button
            size="icon"
            variant="ghost"
            aria-label="Edit link"
            title="Edit"
            onClick={() => onEdit(link)}
          >
            <Pencil className="h-4 w-4" />
          </Button>

          <Button
            size="icon"
            variant="ghost"
            aria-label="Delete link"
            title="Delete"
            className="hover:text-rose-500"
            onClick={() => onDelete(link._id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
