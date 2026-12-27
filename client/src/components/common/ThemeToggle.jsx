import { Monitor, Moon, Sun } from 'lucide-react'
import { Dropdown, DropdownItem } from '@/components/ui'
import { useTheme } from '@/hooks/useTheme'

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme()

  const activeIcon =
    resolvedTheme === 'dark' ? (
      <Moon className="h-4 w-4 text-emerald-400" />
    ) : (
      <Sun className="h-4 w-4 text-amber-500" />
    )

  return (
    <Dropdown
      trigger={
        <button
          type="button"
          aria-label="Toggle color theme"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
        >
          {activeIcon}
        </button>
      }
    >
      <div className="px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
        Theme ({theme})
      </div>
      <DropdownItem icon={<Sun className="h-4 w-4" />} onClick={() => setTheme('light')}>
        Light {theme === 'light' && '✓'}
      </DropdownItem>
      <DropdownItem icon={<Moon className="h-4 w-4" />} onClick={() => setTheme('dark')}>
        Dark {theme === 'dark' && '✓'}
      </DropdownItem>
      <DropdownItem icon={<Monitor className="h-4 w-4" />} onClick={() => setTheme('system')}>
        System {theme === 'system' && '✓'}
      </DropdownItem>
    </Dropdown>
  )
}
