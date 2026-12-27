import { Suspense } from 'react'
import { Skeleton } from '@/components/ui'

export function PageLoader({ children }) {
  return (
    <Suspense
      fallback={
        <div className="space-y-4 py-8">
          <Skeleton className="h-10 w-56" />
          <Skeleton className="h-40 w-full" />
        </div>
      }
    >
      {children}
    </Suspense>
  )
}
