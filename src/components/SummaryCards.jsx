import { Wallet, TrendingUp, TrendingDown } from 'lucide-react'
import { formatCurrency } from '../utils/format'
import { useSummary } from '../hooks/useFinanceSelectors'

export function SummaryCards() {
  const { balance, totalIncome, totalExpense } = useSummary()

  const items = [
    {
      label: 'Total balance',
      value: formatCurrency(balance),
      sub: 'Income minus expenses',
      icon: Wallet,
      accent: 'from-violet-500/15 to-fuchsia-500/10 ring-violet-500/20',
      iconClass: 'text-violet-600 dark:text-violet-400',
    },
    {
      label: 'Income',
      value: formatCurrency(totalIncome),
      sub: 'All credited amounts',
      icon: TrendingUp,
      accent: 'from-emerald-500/15 to-teal-500/10 ring-emerald-500/20',
      iconClass: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      label: 'Expenses',
      value: formatCurrency(totalExpense),
      sub: 'All debited amounts',
      icon: TrendingDown,
      accent: 'from-rose-500/15 to-orange-500/10 ring-rose-500/20',
      iconClass: 'text-rose-600 dark:text-rose-400',
    },
  ]

  return (
    <section aria-labelledby="summary-heading" className="grid gap-4 sm:grid-cols-3">
      <h2 id="summary-heading" className="sr-only">
        Financial summary
      </h2>
      {items.map((item) => (
        <article
          key={item.label}
          className={`rounded-2xl border border-[var(--color-border)] bg-gradient-to-br ${item.accent} p-5 ring-1 ring-inset transition-transform hover:-translate-y-0.5`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-[var(--color-muted)]">
                {item.label}
              </p>
              <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums text-[var(--color-ink)]">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-[var(--color-muted)]">{item.sub}</p>
            </div>
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-surface)] shadow-inner ${item.iconClass}`}
            >
              <item.icon className="h-5 w-5" aria-hidden />
            </span>
          </div>
        </article>
      ))}
    </section>
  )
}
