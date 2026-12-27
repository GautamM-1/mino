import { cn } from '@/utils/cn'
import { getInitials } from '@/utils/formatters'

const SIZES = {
  sm: 'h-7 w-7 text-xs',
  md: 'h-9 w-9 text-xs',
  lg: 'h-14 w-14 text-base',
}

export function Avatar({ src, name, size = 'md', className }) {
  if (src) {
    return (
      <img
        src={src}
        alt={name || 'User avatar'}
        className={cn(
          'rounded-lg object-cover border border-[var(--border-strong)]',
          SIZES[size],
          className
        )}
      />
    )
  }

  return (
    <div
      aria-label={name || 'User avatar'}
      className={cn(
        'inline-flex items-center justify-center rounded-lg font-mono font-semibold select-none',
        'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30',
        SIZES[size],
        className
      )}
    >
      {getInitials(name)}
    </div>
  )
}
