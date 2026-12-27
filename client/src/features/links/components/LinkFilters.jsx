import { Search } from 'lucide-react'
import { Input } from '@/components/ui'

export function LinkFilters({ search, onSearchChange, status, onStatusChange, sort, onSortChange }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="flex-1">
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Filter by alias, title, or destination URL..."
          leftIcon={<Search className="h-4 w-4" />}
        />
      </div>

      <div className="flex gap-2">
        <select
          aria-label="Filter by status"
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          className="h-10 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-primary)] font-mono focus:border-emerald-500 focus:outline-none"
        >
          <option value="all">status: all</option>
          <option value="active">status: active</option>
          <option value="paused">status: paused</option>
        </select>

        <select
          aria-label="Sort links"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="h-10 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-primary)] font-mono focus:border-emerald-500 focus:outline-none"
        >
          <option value="newest">sort: newest</option>
          <option value="clicks">sort: top clicks</option>
        </select>
      </div>
    </div>
  )
}
