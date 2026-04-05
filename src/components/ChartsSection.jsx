import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import { useBalanceTrend, useExpenseByCategory } from '../hooks/useFinanceSelectors'
import { formatCurrency } from '../utils/format'

const PIE_COLORS = [
  '#7c3aed',
  '#db2777',
  '#ea580c',
  '#ca8a04',
  '#059669',
  '#2563eb',
  '#64748b',
]

function ChartCard({ title, description, children, className = '' }) {
  return (
    <div
      className={`rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-sm ${className}`}
    >
      <h3 className="text-base font-semibold text-[var(--color-ink)]">{title}</h3>
      <p className="mt-1 text-sm text-[var(--color-muted)]">{description}</p>
      <div className="mt-4 h-64 w-full min-h-[16rem]">{children}</div>
    </div>
  )
}

export function ChartsSection() {
  const trend = useBalanceTrend(6)
  const byCategory = useExpenseByCategory()
  const pieData = byCategory.map((d) => ({ name: d.name, value: d.value }))

  const isTrendEmpty = trend.every((p) => p.balance === 0)
  const isPieEmpty = pieData.length === 0

  return (
    <section
      aria-labelledby="charts-heading"
      className="grid gap-6 lg:grid-cols-2"
    >
      <h2 id="charts-heading" className="sr-only">
        Charts
      </h2>

      <ChartCard
        title="Balance trend"
        description="Running balance at month end (last 6 months)"
      >
        {isTrendEmpty ? (
          <EmptyChart message="Add income and expenses to see your balance over time." />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="fillBal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#7c3aed" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="opacity-40" stroke="var(--color-border)" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: 'var(--color-muted)' }}
                axisLine={{ stroke: 'var(--color-border)' }}
              />
              <YAxis
                tick={{ fontSize: 11, fill: 'var(--color-muted)' }}
                axisLine={{ stroke: 'var(--color-border)' }}
                tickFormatter={(v) =>
                  v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v)
                }
              />
              <Tooltip
                contentStyle={{
                  background: 'var(--color-surface-2)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '12px',
                }}
                formatter={(value) => [formatCurrency(value), 'Balance']}
              />
              <Area
                type="monotone"
                dataKey="balance"
                stroke="#7c3aed"
                strokeWidth={2}
                fill="url(#fillBal)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </ChartCard>

      <ChartCard
        title="Spending by category"
        description="Expense totals grouped by category"
      >
        {isPieEmpty ? (
          <EmptyChart message="No expense transactions yet — breakdown will appear here." />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={84}
                paddingAngle={2}
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
              >
                {pieData.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: 'var(--color-surface-2)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '12px',
                }}
                formatter={(value) => formatCurrency(value)}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </ChartCard>
    </section>
  )
}

function EmptyChart({ message }) {
  return (
    <div className="flex h-full items-center justify-center rounded-xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface-2)]/50 px-4 text-center text-sm text-[var(--color-muted)]">
      {message}
    </div>
  )
}
