import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Calendar, Link2, SlidersHorizontal, Tag } from 'lucide-react'
import { Button, Card, Input } from '@/components/ui'
import { useAuth } from '@/hooks/useAuth'
import { useToast } from '@/hooks/useToast'
import { linkService } from '@/services/linkService'
import { createLinkSchema } from '@/validators/link.validator'
import { mapApiErrors, parseWithZod } from '@/validators/parseWithZod'

export function ShortenerForm({ onCreated }) {
  const { user } = useAuth()
  const { toast } = useToast()

  const [originalUrl, setOriginalUrl] = useState('')
  const [customAlias, setCustomAlias] = useState('')
  const [title, setTitle] = useState('')
  const [expiresAt, setExpiresAt] = useState('')
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const parsed = parseWithZod(createLinkSchema, {
      originalUrl,
      customAlias,
      title,
      expiresAt,
    })

    if (!parsed.success) {
      setErrors(parsed.fieldErrors)
      return
    }

    setErrors({})
    setIsSubmitting(true)
    try {
      const created = await linkService.createLink(parsed.data)
      toast.success('Short link created', `/${created.shortCode}`)
      setOriginalUrl('')
      setCustomAlias('')
      setTitle('')
      setExpiresAt('')
      onCreated?.(created)
    } catch (err) {
      const apiFields = mapApiErrors(err.errors)
      setErrors(
        Object.keys(apiFields).length > 0
          ? apiFields
          : { customAlias: err.message }
      )
      toast.error('Could not shorten URL', err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card
      glow
      className="overflow-hidden bg-[var(--bg-surface)]/85 backdrop-blur-md"
    >
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          <span className="ml-2 font-mono text-xs text-[var(--text-muted)]">
            mino — shorten
          </span>
        </div>
        <span className="kbd-chip">Enter ↵</span>
      </div>

      <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <Input
              value={originalUrl}
              onChange={(e) => setOriginalUrl(e.target.value)}
              error={errors.originalUrl}
              placeholder="https://github.com/your-org/very-long-repository-url"
              leftIcon={<Link2 className="h-4 w-4 text-emerald-500" />}
              inputClassName="h-11 font-mono text-xs sm:text-sm"
            />
          </div>
          <Button
            type="submit"
            size="lg"
            isLoading={isSubmitting}
            rightIcon={<ArrowRight className="h-4 w-4" />}
            className="sm:w-auto w-full shrink-0"
          >
            Shorten URL
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)] hover:text-emerald-500 transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            {showAdvanced ? 'Hide options' : 'Custom alias, label & expiry'}
          </button>
          {!user && (
            <span className="text-xs font-mono text-[var(--text-muted)]">
              Guest mode • Sign in to save & manage links
            </span>
          )}
        </div>

        <AnimatePresence initial={false}>
          {showAdvanced && (
            <motion.div
              key="advanced-options"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-[var(--border-subtle)]">
                <Input
                  label="--alias (optional)"
                  value={customAlias}
                  onChange={(e) => setCustomAlias(e.target.value)}
                  error={errors.customAlias}
                  placeholder="e.g. api-docs"
                  inputClassName="font-mono"
                />
                <Input
                  label="--title (optional)"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  error={errors.title}
                  placeholder="e.g. API Reference"
                  leftIcon={<Tag className="h-4 w-4" />}
                />
                <Input
                  label="--expires (optional)"
                  type="datetime-local"
                  value={expiresAt}
                  onChange={(e) => setExpiresAt(e.target.value)}
                  error={errors.expiresAt}
                  leftIcon={<Calendar className="h-4 w-4" />}
                  inputClassName="font-mono text-xs"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </Card>
  )
}
