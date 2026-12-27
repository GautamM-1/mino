import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Activity, ChevronLeft, ChevronRight, Link2, MousePointerClick, Plus } from 'lucide-react'
import { Button, Card, EmptyState, Skeleton } from '@/components/ui'
import { ShortenerForm } from '@/features/shortener/components/ShortenerForm'
import { useAuth } from '@/hooks/useAuth'
import { useDebounce } from '@/hooks/useDebounce'
import { useToast } from '@/hooks/useToast'
import { linkService } from '@/services/linkService'
import { formatCompactNumber } from '@/utils/formatters'
import { EditLinkModal } from '@/features/links/components/EditLinkModal'
import { LinkCard } from '@/features/links/components/LinkCard'
import { LinkFilters } from '@/features/links/components/LinkFilters'
import { QrCodeModal } from '@/features/links/components/QrCodeModal'

export function DashboardPage() {
  const { user } = useAuth()
  const { toast } = useToast()

  const [links, setLinks] = useState([])
  const [pagination, setPagination] = useState({ page: 1, limit: 15, total: 0, totalPages: 1 })
  const [page, setPage] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [showCreate, setShowCreate] = useState(false)

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [sort, setSort] = useState('newest')
  const debouncedSearch = useDebounce(search, 250)

  const [qrLink, setQrLink] = useState(null)
  const [editingLink, setEditingLink] = useState(null)

  useEffect(() => {
    let active = true
    linkService
      .getLinks({
        page,
        limit: 15,
        search: debouncedSearch,
        status,
      })
      .then((data) => {
        if (active) {
          setLinks(data.links)
          setPagination(data.pagination)
        }
      })
      .catch((err) => {
        if (active) toast.error('Failed to load links', err.message)
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })

    return () => {
      active = false
    }
  }, [page, debouncedSearch, status, toast])

  const handleSearchChange = (value) => {
    setIsLoading(true)
    setSearch(value)
    setPage(1)
  }

  const handleStatusChange = (value) => {
    setIsLoading(true)
    setStatus(value)
    setPage(1)
  }

  const sortedLinks = useMemo(() => {
    const copy = [...links]
    if (sort === 'clicks') {
      copy.sort((a, b) => (b.clicks || 0) - (a.clicks || 0))
    } else {
      copy.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    }
    return copy
  }, [links, sort])

  const stats = useMemo(() => {
    const totalClicks = links.reduce((sum, l) => sum + (l.clicks || 0), 0)
    const activeLinks = links.filter((l) => l.isActive).length
    return {
      totalLinks: pagination.total || links.length,
      totalClicks,
      activeLinks,
    }
  }, [links, pagination.total])

  const handleToggleActive = async (id, nextActive) => {
    try {
      const updated = await linkService.updateLink(id, { isActive: nextActive })
      setLinks((prev) => prev.map((l) => (l._id === id ? updated : l)))
      toast.info(
        nextActive ? 'Link activated' : 'Link paused',
        `/${updated.shortCode}`
      )
    } catch (err) {
      toast.error('Update failed', err.message)
    }
  }

  const handleSaveEdit = async (id, updates) => {
    const updated = await linkService.updateLink(id, updates)
    setLinks((prev) => prev.map((l) => (l._id === id ? updated : l)))
    toast.success('Link updated', `/${updated.shortCode}`)
  }

  const handleDelete = async (id) => {
    try {
      await linkService.deleteLink(id)
      setLinks((prev) => prev.filter((l) => l._id !== id))
      setPagination((prev) => ({ ...prev, total: Math.max(0, prev.total - 1) }))
      toast.success('Link deleted')
    } catch (err) {
      toast.error('Delete failed', err.message)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Links Dashboard
          </h1>
          <p className="text-sm text-[var(--text-secondary)] font-mono">
            @{user?.username} • manage aliases, QR codes & analytics
          </p>
        </div>

        <Button
          leftIcon={<Plus className="h-4 w-4" />}
          onClick={() => setShowCreate((prev) => !prev)}
        >
          {showCreate ? 'Close' : 'New Short Link'}
        </Button>
      </div>

      <AnimatePresence>
        {showCreate && (
          <motion.div
            key="dashboard-create"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <ShortenerForm
              onCreated={(created) => {
                setLinks((prev) => [created, ...prev])
                setPagination((prev) => ({ ...prev, total: prev.total + 1 }))
                setShowCreate(false)
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4 flex items-center justify-between bg-[var(--bg-surface)]/85 backdrop-blur-sm">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
              Total Links
            </p>
            <p className="text-2xl font-bold font-mono text-[var(--text-primary)] mt-1">
              {stats.totalLinks}
            </p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500">
            <Link2 className="h-5 w-5" />
          </span>
        </Card>

        <Card className="p-4 flex items-center justify-between bg-[var(--bg-surface)]/85 backdrop-blur-sm">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
              Clicks (this page)
            </p>
            <p className="text-2xl font-bold font-mono text-[var(--text-primary)] mt-1">
              {formatCompactNumber(stats.totalClicks)}
            </p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500">
            <MousePointerClick className="h-5 w-5" />
          </span>
        </Card>

        <Card className="p-4 flex items-center justify-between bg-[var(--bg-surface)]/85 backdrop-blur-sm">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
              Active (this page)
            </p>
            <p className="text-2xl font-bold font-mono text-[var(--text-primary)] mt-1">
              {stats.activeLinks}
            </p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/10 text-violet-500">
            <Activity className="h-5 w-5" />
          </span>
        </Card>
      </div>

      <LinkFilters
        search={search}
        onSearchChange={handleSearchChange}
        status={status}
        onStatusChange={handleStatusChange}
        sort={sort}
        onSortChange={setSort}
      />

      {isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      ) : sortedLinks.length === 0 ? (
        <EmptyState
          icon={<Link2 className="h-6 w-6" />}
          title={
            pagination.total === 0 && !debouncedSearch && status === 'all'
              ? 'No short links yet'
              : 'No matching links'
          }
          description={
            pagination.total === 0 && !debouncedSearch && status === 'all'
              ? 'Create your first shortened link to start tracking clicks and generating QR codes.'
              : 'Try adjusting your search query or status filter.'
          }
          action={
            pagination.total === 0 && !debouncedSearch && status === 'all' ? (
              <Button onClick={() => setShowCreate(true)}>Create first link</Button>
            ) : (
              <Button
                variant="outline"
                onClick={() => {
                  setSearch('')
                  setStatus('all')
                  setPage(1)
                }}
              >
                Reset filters
              </Button>
            )
          }
        />
      ) : (
        <div className="space-y-3">
          <AnimatePresence initial={false}>
            {sortedLinks.map((link) => (
              <motion.div
                key={link._id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.2 }}
              >
                <LinkCard
                  link={link}
                  onToggleActive={handleToggleActive}
                  onEdit={setEditingLink}
                  onDelete={handleDelete}
                  onShowQr={setQrLink}
                />
              </motion.div>
            ))}
          </AnimatePresence>

          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs font-mono text-[var(--text-muted)]">
                Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
              </span>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={pagination.page <= 1}
                  leftIcon={<ChevronLeft className="h-3.5 w-3.5" />}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Prev
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={pagination.page >= pagination.totalPages}
                  rightIcon={<ChevronRight className="h-3.5 w-3.5" />}
                  onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      <QrCodeModal
        link={qrLink}
        isOpen={Boolean(qrLink)}
        onClose={() => setQrLink(null)}
      />

      <EditLinkModal
        link={editingLink}
        isOpen={Boolean(editingLink)}
        onClose={() => setEditingLink(null)}
        onSave={handleSaveEdit}
      />
    </motion.div>
  )
}
