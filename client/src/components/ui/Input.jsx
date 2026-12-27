import { forwardRef, useId } from 'react'
import { cn } from '@/utils/cn'

export const Input = forwardRef(function Input(
  {
    label,
    error,
    helperText,
    leftIcon,
    rightElement,
    className,
    inputClassName,
    id,
    ...props
  },
  ref
) {
  const generatedId = useId()
  const inputId = id || generatedId

  return (
    <div className={cn('w-full space-y-1.5', className)}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)] font-mono"
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3 text-[var(--text-muted)]">
            {leftIcon}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'w-full h-10 rounded-lg border bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors',
            'border-[var(--border-strong)] focus:border-emerald-500 focus:outline-none',
            leftIcon && 'pl-9',
            rightElement && 'pr-10',
            error && 'border-rose-500 focus:border-rose-500',
            inputClassName
          )}
          {...props}
        />
        {rightElement && <div className="absolute right-2 flex items-center">{rightElement}</div>}
      </div>
      {error ? (
        <p className="text-xs text-rose-500 font-mono">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-[var(--text-muted)]">{helperText}</p>
      ) : null}
    </div>
  )
})
