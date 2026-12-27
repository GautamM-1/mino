import { ArrowLeft, Terminal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button, Card } from '@/components/ui'
import { ROUTES } from '@/constants/routes'

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-md py-16">
      <Card className="p-8 text-center space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
          <Terminal className="h-5 w-5 text-emerald-500" />
        </div>
        <h1 className="text-2xl font-bold font-mono text-[var(--text-primary)]">404</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          The page you requested does not exist on this router.
        </p>
        <Link to={ROUTES.HOME} className="inline-block">
          <Button variant="outline" leftIcon={<ArrowLeft className="h-4 w-4" />}>
            Return Home
          </Button>
        </Link>
      </Card>
    </div>
  )
}
