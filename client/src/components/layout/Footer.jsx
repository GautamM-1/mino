import { Terminal } from 'lucide-react'

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-(--border-subtle) bg-(--bg-surface)/70 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-2 px-4 py-5 sm:px-6 text-xs font-mono text-[var(--text-muted)]">
        <div className="flex items-center gap-2">
          <Terminal className="h-3.5 w-3.5 text-emerald-500" />
          <span>mino</span>
          <span className="hidden sm:inline">•</span>
          <span>© {new Date().getFullYear()} All rights reserved.</span>
        </div>
        <span>
          Made by{' '}
          <a
            href="https://www.linkedin.com/in/gautammaity/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-400 transition-colors"
          >
            @Gautam
          </a>
        </span>
      </div>
    </footer>
  )
}
