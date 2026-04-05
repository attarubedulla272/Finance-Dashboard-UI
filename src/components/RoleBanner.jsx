import { Eye } from 'lucide-react'
import { useFinanceStore } from '../store/useFinanceStore'

export function RoleBanner() {
  const role = useFinanceStore((s) => s.role)
  if (role !== 'viewer') return null

  return (
    <div
      className="mx-auto flex max-w-6xl items-center gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-900 dark:border-amber-400/30 dark:bg-amber-500/15 dark:text-amber-100"
      role="status"
    >
      <Eye className="h-5 w-5 shrink-0" aria-hidden />
      <p>
        <span className="font-semibold">Viewer mode:</span> you can explore
        data and export it. Switch role to <strong>Admin</strong> in the header
        to add, edit, or delete transactions.
      </p>
    </div>
  )
}
