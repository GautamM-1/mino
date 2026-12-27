import { useEffect } from 'react'
import { ExternalLink, Loader2 } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { Button, Card } from '@/components/ui'
import { buildShortUrl } from '@/utils/formatters'

export function RedirectPage() {
  const { shortCode } = useParams()
  const targetUrl = buildShortUrl(shortCode)

  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.replace(targetUrl)
    }, 350)
    return () => clearTimeout(timer)
  }, [targetUrl])

  return (
    <div className="mx-auto max-w-md py-16">
      <Card glow className="p-8 text-center space-y-4 bg-[var(--bg-surface)]/90 backdrop-blur-sm">
        <Loader2 className="h-6 w-6 animate-spin text-emerald-500 mx-auto" />
        <p className="font-mono text-xs uppercase tracking-wider text-emerald-500">
          302 Redirecting
        </p>
        <p className="text-sm text-[var(--text-secondary)]">
          Forwarding <span className="font-mono text-[var(--text-primary)]">/{shortCode}</span>
        </p>
        <a href={targetUrl} className="inline-block">
          <Button size="sm" rightIcon={<ExternalLink className="h-3.5 w-3.5" />}>
            Open now
          </Button>
        </a>
      </Card>
    </div>
  )
}
