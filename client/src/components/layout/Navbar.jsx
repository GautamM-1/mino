import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, Terminal, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { ProfileMenu } from '@/components/common/ProfileMenu'
import { ThemeToggle } from '@/components/common/ThemeToggle'
import { Button } from '@/components/ui'
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/utils/cn'

export function Navbar() {
  const { isAuthenticated } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  const navLinkClass = ({ isActive }) =>
    cn(
      'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
      isActive
        ? 'bg-[var(--bg-elevated)] text-emerald-600 dark:text-emerald-400'
        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
    )

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link to={ROUTES.HOME} className="flex items-center gap-2.5 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 transition-transform group-hover:scale-105">
              <Terminal className="h-4 w-4" />
            </span>
            <span className="font-mono text-base font-bold tracking-tight text-[var(--text-primary)]">
              mino
            </span>
          </Link>

          {isAuthenticated && (
            <nav className="hidden md:flex items-center gap-1">
              <NavLink to={ROUTES.DASHBOARD} className={navLinkClass}>
                Dashboard
              </NavLink>
            </nav>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          {isAuthenticated ? (
            <ProfileMenu />
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link to={ROUTES.LOGIN}>
                <Button variant="ghost" size="sm">
                  Sign in
                </Button>
              </Link>
              <Link to={ROUTES.REGISTER}>
                <Button size="sm">Get started</Button>
              </Link>
            </div>
          )}

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="md:hidden overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-md"
          >
            <div className="px-4 py-3 space-y-1.5">
              {isAuthenticated ? (
                <NavLink
                  to={ROUTES.DASHBOARD}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => cn('block', navLinkClass({ isActive }))}
                >
                  Dashboard
                </NavLink>
              ) : (
                <div className="flex gap-2 pt-1">
                  <Link to={ROUTES.LOGIN} onClick={() => setMobileOpen(false)} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      Sign in
                    </Button>
                  </Link>
                  <Link to={ROUTES.REGISTER} onClick={() => setMobileOpen(false)} className="flex-1">
                    <Button size="sm" className="w-full">
                      Get started
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
