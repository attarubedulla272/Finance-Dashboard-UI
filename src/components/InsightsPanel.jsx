import { Lightbulb, ArrowRight } from 'lucide-react'
import { formatCurrency } from '../utils/format'
import { useInsights } from '../hooks/useFinanceSelectors'

export function InsightsPanel() {
  const {
    highestCategory,
    highestAmount,
    expenseThisMonth,
    expenseLastMonth,
    monthOverMonthPct,
    observations,
  } = useInsights()

  const hasData = highestCategory || expenseThisMonth > 0 || expenseLastMonth > 0

  return (
    <section
      aria-labelledby="insights-heading"
      className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-sm"
    >
      <div className="flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400">
          <Lightbulb className="h-5 w-5" aria-hidden />
        </span>
        <div>
          <h2
            id="insights-heading"
            className="text-base font-semibold text-[var(--color-ink)]"
          >
            Insights
          </h2>
          <p className="text-sm text-[var(--color-muted)]">
            Quick takeaways from your data
          </p>
        </div>
      </div>

      {!hasData ? (
        <p className="mt-4 text-sm text-[var(--color-muted)]">
          Once you have transactions, you will see highest category, monthly
          comparison, and tips here.
        </p>
      ) : (
        <>
          <dl className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-[var(--color-surface-2)] p-4">
              <dt className="text-xs font-medium uppercase tracking-wide text-[var(--color-muted)]">
                Top spending category
              </dt>
              <dd className="mt-1 text-lg font-semibold text-[var(--color-ink)]">
                {highestCategory ?? '—'}
              </dd>
              <dd className="text-sm text-[var(--color-muted)]">
                {highestAmount > 0 ? formatCurrency(highestAmount) : '—'} total
              </dd>
            </div>
            <div className="rounded-xl bg-[var(--color-surface-2)] p-4">
              <dt className="text-xs font-medium uppercase tracking-wide text-[var(--color-muted)]">
                This month (expenses)
              </dt>
              <dd className="mt-1 text-lg font-semibold tabular-nums text-[var(--color-ink)]">
                {formatCurrency(expenseThisMonth)}
              </dd>
              <dd className="text-sm text-[var(--color-muted)]">Current calendar month</dd>
            </div>
            <div className="rounded-xl bg-[var(--color-surface-2)] p-4">
              <dt className="text-xs font-medium uppercase tracking-wide text-[var(--color-muted)]">
                vs last month
              </dt>
              <dd className="mt-1 flex items-center gap-1 text-lg font-semibold text-[var(--color-ink)]">
                {monthOverMonthPct === 0 ? (
                  'Flat'
                ) : (
                  <>
                    {monthOverMonthPct > 0 ? '+' : ''}
                    {monthOverMonthPct}%
                    <ArrowRight
                      className={`h-4 w-4 ${
                        monthOverMonthPct > 0
                          ? 'rotate-[-45deg] text-rose-500'
                          : 'rotate-45 text-emerald-500'
                      }`}
                      aria-hidden
                    />
                  </>
                )}
              </dd>
              <dd className="text-sm text-[var(--color-muted)]">
                Last month: {formatCurrency(expenseLastMonth)}
              </dd>
            </div>
          </dl>

          {observations.length > 0 && (
            <ul className="mt-4 space-y-2 border-t border-[var(--color-border)] pt-4">
              {observations.map((text, i) => (
                <li key={i} className="flex gap-2 text-sm">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500"
                    aria-hidden
                  />
                  <span className="text-[var(--color-ink)]">{text}</span>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  )
}
