import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, ExternalLink, Globe, Laptop, MousePointerClick } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { CopyButton } from '@/components/common/CopyButton'
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Skeleton,
} from '@/components/ui'
import { ROUTES } from '@/constants/routes'
import { linkService } from '@/services/linkService'
import {
  buildShortUrl,
  formatCompactNumber,
  formatDate,
  truncateUrl,
} from '@/utils/formatters'

export function AnalyticsPage() {
  const { id } = useParams()
  const [link, setLink] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    linkService
      .getLinkById(id)
      .then((data) => {
        if (active) {
          setLink(data)
          setError(null)
        }
      })
      .catch((err) => {
        if (active) setError(err.message)
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })
    return () => {
      active = false
    }
  }, [id])

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-44 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Skeleton className="h-56 w-full" />
          <Skeleton className="h-56 w-full" />
        </div>
      </div>
    )
  }

  if (error || !link) {
    return (
      <EmptyState
        title="Link not found"
        description={error || 'The requested analytics record does not exist.'}
        action={
          <Link to={ROUTES.DASHBOARD}>
            <Button variant="outline" leftIcon={<ArrowLeft className="h-4 w-4" />}>
              Back to Dashboard
            </Button>
          </Link>
        }
      />
    )
  }

  const daily = link.analytics?.daily || []
  const maxDaily = Math.max(...daily.map((d) => d.clicks), 1)
  const referrers = [...(link.analytics?.referrers || [])].sort(
    (a, b) => (b.count || 0) - (a.count || 0)
  )
  const devices = link.analytics?.devices || { Desktop: 0, Mobile: 0, Tablet: 0 }
  const totalDeviceClicks = Object.values(devices).reduce((s, v) => s + v, 0) || 1
  const shortUrl = link.shortUrl || buildShortUrl(link.shortCode)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.26 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <Link
            to={ROUTES.DASHBOARD}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)] hover:text-emerald-500"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            cd /dashboard
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">
              {link.title || link.shortCode}
            </h1>
            <Badge variant={link.isActive ? 'active' : 'paused'}>
              {link.isActive ? 'active' : 'paused'}
            </Badge>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[var(--text-secondary)]">
            <a
              href={shortUrl}
              target="_blank"
              rel="noreferrer"
              className="text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              {shortUrl}
            </a>
            <span>→</span>
            <a
              href={link.originalUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
            >
              {truncateUrl(link.originalUrl, 60)}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <CopyButton text={shortUrl} label="Copy Short URL" size="md" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4 bg-[var(--bg-surface)]/85 backdrop-blur-sm">
          <p className="text-xs font-mono uppercase text-[var(--text-muted)]">Total Clicks</p>
          <p className="mt-1 text-2xl font-bold font-mono text-[var(--text-primary)] flex items-center gap-2">
            <MousePointerClick className="h-5 w-5 text-emerald-500" />
            {formatCompactNumber(link.clicks)}
          </p>
        </Card>
        <Card className="p-4 bg-[var(--bg-surface)]/85 backdrop-blur-sm">
          <p className="text-xs font-mono uppercase text-[var(--text-muted)]">Created</p>
          <p className="mt-1 text-lg font-semibold font-mono text-[var(--text-primary)]">
            {formatDate(link.createdAt)}
          </p>
        </Card>
        <Card className="p-4 bg-[var(--bg-surface)]/85 backdrop-blur-sm">
          <p className="text-xs font-mono uppercase text-[var(--text-muted)]">Top Referrer</p>
          <p className="mt-1 text-lg font-semibold font-mono text-[var(--text-primary)] truncate">
            {referrers[0]?.source || 'Direct'}
          </p>
        </Card>
      </div>

      <Card className="bg-[var(--bg-surface)]/85 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Daily Click Velocity</CardTitle>
          <CardDescription>Redirect volume for /{link.shortCode}</CardDescription>
        </CardHeader>
        <CardContent>
          {daily.length === 0 ? (
            <p className="py-10 text-center text-sm font-mono text-[var(--text-muted)]">
              No click activity yet. Share your short link to start collecting analytics.
            </p>
          ) : (
            <div className="flex items-end justify-between gap-2 sm:gap-4 h-44 pt-4">
              {daily.slice(-7).map((item, idx) => {
                const heightPct = Math.max(Math.round((item.clicks / maxDaily) * 100), 6)
                return (
                  <div
                    key={item.date}
                    className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
                  >
                    <span className="text-[11px] font-mono text-[var(--text-secondary)]">
                      {item.clicks}
                    </span>
                    <div className="w-full max-w-12 flex-1 flex items-end">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${heightPct}%` }}
                        transition={{
                          duration: 0.45,
                          delay: idx * 0.05,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="w-full rounded-t-md bg-emerald-500/80 hover:bg-emerald-400 transition-colors"
                      />
                    </div>
                    <span className="text-[11px] font-mono text-[var(--text-muted)]">
                      {item.date.slice(5)}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-[var(--bg-surface)]/85 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-cyan-500" />
              Top Referrers
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {referrers.length === 0 ? (
              <p className="text-sm text-[var(--text-muted)] font-mono">No referrer data yet.</p>
            ) : (
              referrers.map((ref) => (
                <div key={ref.source} className="flex items-center justify-between text-sm">
                  <span className="font-mono text-[var(--text-primary)]">{ref.source}</span>
                  <Badge variant="neutral">{ref.count} clicks</Badge>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card className="bg-[var(--bg-surface)]/85 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Laptop className="h-4 w-4 text-emerald-500" />
              Device Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3.5">
            {Object.entries(devices).map(([device, count], idx) => {
              const pct = Math.round((count / totalDeviceClicks) * 100)
              return (
                <div key={device} className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-[var(--text-primary)]">{device}</span>
                    <span className="text-[var(--text-secondary)]">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.45, delay: idx * 0.06 }}
                      className="h-full rounded-full bg-emerald-500"
                    />
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}
