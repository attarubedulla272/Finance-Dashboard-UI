import {
  LayoutDashboard,
  Moon,
  Sun,
  Monitor,
  Shield,
  Eye,
} from 'lucide-react'
import { useFinanceStore } from '../store/useFinanceStore'

const roleConfig = {
  admin: { label: 'Admin', icon: Shield, hint: 'Can add and edit transactions' },
  viewer: { label: 'Viewer', icon: Eye, hint: 'View only' },
}

export function Header() {
  const role = useFinanceStore((s) => s.role)
  const setRole = useFinanceStore((s) => s.setRole)
  const theme = useFinanceStore((s) => s.theme)
  const setTheme = useFinanceStore((s) => s.setTheme)

  const RC = roleConfig[role].icon

  return (
    <header className="border-b border-[var(--color-border)] bg-[var(--color-surface-2)]/80 backdrop-blur-md sticky top-0 z-40">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 text-left">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-600/25 dark:bg-violet-500 dark:shadow-violet-500/20">
            <LayoutDashboard className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-[var(--color-ink)]">
              Finance Dashboard
            </h1>
            <p className="text-sm text-[var(--color-muted)]">
              Track activity, spending, and trends
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          <div
            className="flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-1.5"
            title={roleConfig[role].hint}
          >
            <RC className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
            <label htmlFor="role-select" className="sr-only">
              Role
            </label>
            <select
              id="role-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="max-w-[140px] cursor-pointer bg-transparent text-sm font-medium text-[var(--color-ink)] outline-none"
            >
              <option value="viewer">{roleConfig.viewer.label}</option>
              <option value="admin">{roleConfig.admin.label}</option>
            </select>
          </div>

          <div className="flex rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-1">
            <ThemeBtn
              active={theme === 'light'}
              onClick={() => setTheme('light')}
              label="Light"
            >
              <Sun className="h-4 w-4" />
            </ThemeBtn>
            <ThemeBtn
              active={theme === 'system'}
              onClick={() => setTheme('system')}
              label="System"
            >
              <Monitor className="h-4 w-4" />
            </ThemeBtn>
            <ThemeBtn
              active={theme === 'dark'}
              onClick={() => setTheme('dark')}
              label="Dark"
            >
              <Moon className="h-4 w-4" />
            </ThemeBtn>
          </div>
        </div>
      </div>
    </header>
  )
}

function ThemeBtn({ active, onClick, label, children }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-lg p-2 transition-colors ${
        active
          ? 'bg-violet-600 text-white shadow-sm dark:bg-violet-500'
          : 'text-[var(--color-muted)] hover:bg-[var(--color-surface-2)] hover:text-[var(--color-ink)]'
      }`}
    >
      {children}
    </button>
  )
}
