import { cn } from '@/utils/cn'

const BADGE_VARIANTS = {
  active:
    'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
  paused:
    'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25',
  expired:
    'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/25',
  info:
    'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/25',
  neutral:
    'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
}

export function Badge({ children, variant = 'neutral', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-mono font-medium',
        BADGE_VARIANTS[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
