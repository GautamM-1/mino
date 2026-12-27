import { ChevronDown, LogOut, User } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Avatar, Dropdown, DropdownItem } from '@/components/ui'
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'
import { useToast } from '@/hooks/useToast'

export function ProfileMenu() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const { toast } = useToast()

  if (!user) return null

  const displayName = user.fullName || user.username

  const handleLogout = async () => {
    await logout()
    toast.info('Signed out', 'Session closed.')
    navigate(ROUTES.HOME)
  }

  return (
    <Dropdown
      trigger={
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-2 py-1.5 hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
        >
          <Avatar name={displayName} size="sm" />
          <span className="hidden sm:inline text-sm font-medium text-[var(--text-primary)] max-w-28 truncate">
            {displayName}
          </span>
          <ChevronDown className="h-3.5 w-3.5 text-[var(--text-muted)]" />
        </button>
      }
    >
      <div className="px-3.5 py-2 border-b border-[var(--border-subtle)]">
        <p className="text-sm font-medium text-[var(--text-primary)] truncate">
          {displayName}
        </p>
        <p className="text-xs font-mono text-[var(--text-muted)] truncate">
          @{user.username}
        </p>
      </div>
      <div className="py-1">
        <DropdownItem
          icon={<User className="h-4 w-4" />}
          onClick={() => navigate(ROUTES.PROFILE)}
        >
          Profile & Settings
        </DropdownItem>
      </div>
      <div className="border-t border-[var(--border-subtle)] pt-1">
        <DropdownItem
          icon={<LogOut className="h-4 w-4" />}
          danger
          onClick={handleLogout}
        >
          Sign out
        </DropdownItem>
      </div>
    </Dropdown>
  )
}
