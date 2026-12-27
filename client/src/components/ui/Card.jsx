import { cn } from '@/utils/cn'

export function Card({ children, className, glow = false, ...props }) {
  return (
    <div
      className={cn(
        'ide-panel rounded-xl transition-colors',
        glow && 'terminal-glow',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className }) {
  return <div className={cn('px-5 py-4 border-b border-[var(--border-subtle)]', className)}>{children}</div>
}

export function CardTitle({ children, className }) {
  return (
    <h3 className={cn('text-base font-semibold text-[var(--text-primary)]', className)}>
      {children}
    </h3>
  )
}

export function CardDescription({ children, className }) {
  return <p className={cn('text-sm text-[var(--text-secondary)] mt-0.5', className)}>{children}</p>
}

export function CardContent({ children, className }) {
  return <div className={cn('p-5', className)}>{children}</div>
}

export function CardFooter({ children, className }) {
  return (
    <div
      className={cn(
        'px-5 py-3.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3',
        className
      )}
    >
      {children}
    </div>
  )
}
