import { useState } from 'react'
import { motion } from 'motion/react'
import { BarChart3, Code2, QrCode, ShieldCheck, Terminal, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button, Card } from '@/components/ui'
import { ROUTES } from '@/constants/routes'
import { QrCodeModal } from '@/features/links/components/QrCodeModal'
import { useAuth } from '@/hooks/useAuth'
import { ShortenerForm } from '@/features/shortener/components/ShortenerForm'
import { ShortResultCard } from '@/features/shortener/components/ShortResultCard'

const FEATURES = [
  {
    icon: <Zap className="h-4 w-4 text-emerald-500" />,
    title: 'Instant Alias Routing',
    desc: 'Generate collision-safe 6-char codes or custom readable aliases in milliseconds.',
  },
  {
    icon: <BarChart3 className="h-4 w-4 text-cyan-500" />,
    title: 'Click Telemetry',
    desc: 'Track daily click counts, referrer domains, and desktop/mobile/tablet splits.',
  },
  {
    icon: <QrCode className="h-4 w-4 text-violet-500" />,
    title: 'Vector QR Exports',
    desc: 'Every short link includes an instant scannable QR code with SVG download.',
  },
  {
    icon: <ShieldCheck className="h-4 w-4 text-amber-500" />,
    title: 'Lifecycle Controls',
    desc: 'Pause, resume, edit destinations, rename aliases, or set expiry timestamps.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
  },
}

export function HomePage() {
  const { isAuthenticated } = useAuth()
  const [latestLink, setLatestLink] = useState(null)
  const [qrLink, setQrLink] = useState(null)

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-14 py-4 sm:py-10"
    >

      <motion.section
        variants={itemVariants}
        className="mx-auto max-w-3xl text-center space-y-5"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 backdrop-blur-sm px-3.5 py-1 text-xs font-mono text-[var(--text-secondary)]">
          <Terminal className="h-3.5 w-3.5 text-emerald-500" />
          <span>~/mino</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
          Shorten URLs with{' '}
          <span className="font-mono text-emerald-600 dark:text-emerald-400">
            precision
          </span>
          .
        </h1>

        <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
          Clean short links, custom aliases, QR codes, and real-time click analytics in a fast, developer-first interface.
        </p>
      </motion.section>

      <motion.section
        variants={itemVariants}
        className="mx-auto max-w-3xl space-y-4"
      >
        <ShortenerForm onCreated={(created) => setLatestLink(created)} />
        <ShortResultCard link={latestLink} onShowQr={(link) => setQrLink(link)} />
      </motion.section>

      <motion.section
        variants={itemVariants}
        className="mx-auto max-w-5xl space-y-6"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-emerald-500" />
            <h2 className="text-sm font-mono uppercase tracking-wider text-[var(--text-secondary)]">
              Capabilities
            </h2>
          </div>
          {isAuthenticated ? (
            <Link to={ROUTES.DASHBOARD}>
              <Button variant="outline" size="sm">
                Open Dashboard →
              </Button>
            </Link>
          ) : (
            <Link to={ROUTES.REGISTER}>
              <Button variant="outline" size="sm">
                Create Account →
              </Button>
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((item) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.18 }}
            >
              <Card className="h-full p-5 space-y-2.5 bg-[var(--bg-surface)]/80 backdrop-blur-sm hover:border-[var(--border-strong)] transition-colors">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                  {item.icon}
                </div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.desc}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <QrCodeModal
        link={qrLink}
        isOpen={Boolean(qrLink)}
        onClose={() => setQrLink(null)}
      />
    </motion.div>
  )
}
