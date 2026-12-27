import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react'
import { useToast } from '@/hooks/useToast'
import { cn } from '@/utils/cn'

const ICONS = {
  success: <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />,
  error: <AlertCircle className="h-4 w-4 text-rose-500 shrink-0" />,
  info: <Info className="h-4 w-4 text-cyan-500 shrink-0" />,
}

export function ToastContainer() {
  const { toasts, removeToast } = useToast()

  if (toasts.length === 0) return null

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((item) => (
        <div
          key={item.id}
          className={cn(
            'pointer-events-auto flex items-start gap-3 rounded-xl ide-panel shadow-lg px-4 py-3 animate-fade-slide'
          )}
        >
          <div className="mt-0.5">{ICONS[item.variant] || ICONS.info}</div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[var(--text-primary)]">{item.title}</p>
            {item.description && (
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">{item.description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => removeToast(item.id)}
            aria-label="Dismiss notification"
            className="text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  )
}
