import { Fragment, useMemo, useState } from 'react'
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  RefreshCw,
  Loader2,
} from 'lucide-react'
import { useFinanceStore } from '../store/useFinanceStore'
import {
  buildMonthGroups,
  useFilteredSortedTransactions,
} from '../hooks/useFinanceSelectors'
import { formatCurrency, formatDate } from '../utils/format'
import { CATEGORIES } from '../data/mockTransactions'
import { TransactionModal } from './TransactionModal'
import { ExportMenu } from './ExportMenu'
import { fetchMockTransactions } from '../api/mockApi'

export function TransactionsSection() {
  const role = useFinanceStore((s) => s.role)
  const isAdmin = role === 'admin'
  const filterType = useFinanceStore((s) => s.filterType)
  const setFilterType = useFinanceStore((s) => s.setFilterType)
  const filterCategory = useFinanceStore((s) => s.filterCategory)
  const setFilterCategory = useFinanceStore((s) => s.setFilterCategory)
  const search = useFinanceStore((s) => s.search)
  const setSearch = useFinanceStore((s) => s.setSearch)
  const sortField = useFinanceStore((s) => s.sortField)
  const sortDir = useFinanceStore((s) => s.sortDir)
  const setSort = useFinanceStore((s) => s.setSort)
  const groupByMonth = useFinanceStore((s) => s.groupByMonth)
  const setGroupByMonth = useFinanceStore((s) => s.setGroupByMonth)
  const addTransaction = useFinanceStore((s) => s.addTransaction)
  const updateTransaction = useFinanceStore((s) => s.updateTransaction)
  const deleteTransaction = useFinanceStore((s) => s.deleteTransaction)
  const resetToDemoData = useFinanceStore((s) => s.resetToDemoData)

  const setTransactionsFromApi = (list) => {
    useFinanceStore.setState({ transactions: list })
  }

  const rows = useFilteredSortedTransactions()
  const allCount = useFinanceStore((s) => s.transactions.length)
  const monthGroups = useMemo(
    () => (groupByMonth ? buildMonthGroups(rows) : null),
    [rows, groupByMonth]
  )

  const [modalOpen, setModalOpen] = useState(false)
  const [modalKey, setModalKey] = useState(0)
  const [editing, setEditing] = useState(null)
  const [apiLoading, setApiLoading] = useState(false)

  function openAdd() {
    setEditing(null)
    setModalKey((k) => k + 1)
    setModalOpen(true)
  }

  function openEdit(row) {
    setEditing(row)
    setModalKey((k) => k + 1)
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
  }

  function handleSave(payload) {
    if (editing) {
      updateTransaction(editing.id, payload)
    } else {
      addTransaction(payload)
    }
  }

  async function handleMockApiRefresh() {
    if (!isAdmin) return
    setApiLoading(true)
    try {
      const res = await fetchMockTransactions()
      if (res.ok) setTransactionsFromApi(res.data)
    } finally {
      setApiLoading(false)
    }
  }

  function toggleSort(field) {
    if (sortField === field) {
      setSort(field, sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      const defaultDir = field === 'category' ? 'asc' : 'desc'
      setSort(field, defaultDir)
    }
  }

  return (
    <section
      aria-labelledby="tx-heading"
      className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm"
    >
      <div className="flex flex-col gap-4 border-b border-[var(--color-border)] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="tx-heading"
            className="text-base font-semibold text-[var(--color-ink)]"
          >
            Transactions
          </h2>
          <p className="text-sm text-[var(--color-muted)]">
            {allCount === 0
              ? 'No transactions yet'
              : `${rows.length} shown · ${allCount} total`}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ExportMenu />
          {isAdmin && (
            <>
              <button
                type="button"
                onClick={handleMockApiRefresh}
                disabled={apiLoading}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-surface)] disabled:opacity-50"
                title="Replace list with mock API response"
              >
                {apiLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                ) : (
                  <RefreshCw className="h-4 w-4" aria-hidden />
                )}
                Mock API
              </button>
              <button
                type="button"
                onClick={resetToDemoData}
                className="rounded-xl border border-[var(--color-border)] px-3 py-2 text-sm font-medium text-[var(--color-muted)] hover:bg-[var(--color-surface-2)] hover:text-[var(--color-ink)]"
              >
                Reset demo
              </button>
              <button
                type="button"
                onClick={openAdd}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-violet-700 dark:bg-violet-500 dark:hover:bg-violet-600"
              >
                <Plus className="h-4 w-4" aria-hidden />
                Add
              </button>
            </>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3 p-5 lg:flex-row lg:flex-wrap lg:items-end">
        <div className="relative min-w-[200px] flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]"
            aria-hidden
          />
          <input
            type="search"
            placeholder="Search category, note, or amount…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-2)] py-2 pl-10 pr-3 text-sm text-[var(--color-ink)] outline-none focus:ring-2 focus:ring-violet-500"
            aria-label="Search transactions"
          />
        </div>
        <label className="flex flex-col text-xs font-medium text-[var(--color-muted)]">
          Type
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="mt-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-sm text-[var(--color-ink)] outline-none focus:ring-2 focus:ring-violet-500"
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>
        <label className="flex flex-col text-xs font-medium text-[var(--color-muted)]">
          Category
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="mt-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-sm text-[var(--color-ink)] outline-none focus:ring-2 focus:ring-violet-500"
          >
            <option value="all">All</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label className="flex cursor-pointer items-center gap-2 self-end rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-sm font-medium text-[var(--color-ink)]">
          <input
            type="checkbox"
            checked={groupByMonth}
            onChange={(e) => setGroupByMonth(e.target.checked)}
            className="size-4 rounded border-[var(--color-border)] text-violet-600 focus:ring-violet-500"
          />
          Group by month
        </label>
      </div>

      <div className="overflow-x-auto px-2 pb-5">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border)] text-[var(--color-muted)]">
              <th scope="col" className="px-3 py-3 font-medium">
                <SortBtn
                  label="Date"
                  active={sortField === 'date'}
                  dir={sortDir}
                  onClick={() => toggleSort('date')}
                />
              </th>
              <th scope="col" className="px-3 py-3 font-medium">
                <SortBtn
                  label="Category"
                  active={sortField === 'category'}
                  dir={sortDir}
                  onClick={() => toggleSort('category')}
                />
              </th>
              <th scope="col" className="px-3 py-3 font-medium">
                Type
              </th>
              <th scope="col" className="px-3 py-3 text-right font-medium">
                <div className="flex justify-end">
                  <SortBtn
                    label="Amount"
                    active={sortField === 'amount'}
                    dir={sortDir}
                    onClick={() => toggleSort('amount')}
                  />
                </div>
              </th>
              <th scope="col" className="px-3 py-3 font-medium">
                Note
              </th>
              {isAdmin && (
                <th scope="col" className="px-3 py-3 text-right font-medium">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={isAdmin ? 6 : 5}
                  className="px-3 py-12 text-center text-[var(--color-muted)]"
                >
                  {allCount === 0
                    ? 'No transactions yet. Switch to Admin and add one, or load the mock API.'
                    : 'No rows match your filters. Try clearing search or filters.'}
                </td>
              </tr>
            ) : groupByMonth && monthGroups ? (
              monthGroups.map((g) => (
                <Fragment key={g.key}>
                  <tr className="bg-[var(--color-surface-2)]/90">
                    <td
                      colSpan={isAdmin ? 6 : 5}
                      className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-[var(--color-muted)]"
                    >
                      {g.label}
                    </td>
                  </tr>
                  {g.rows.map((t) => (
                    <TransactionRow
                      key={t.id}
                      t={t}
                      isAdmin={isAdmin}
                      onEdit={openEdit}
                      onDelete={deleteTransaction}
                    />
                  ))}
                </Fragment>
              ))
            ) : (
              rows.map((t) => (
                <TransactionRow
                  key={t.id}
                  t={t}
                  isAdmin={isAdmin}
                  onEdit={openEdit}
                  onDelete={deleteTransaction}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <TransactionModal
          key={modalKey}
          onClose={closeModal}
          onSave={handleSave}
          initial={editing}
          title={editing ? 'Edit transaction' : 'New transaction'}
        />
      )}
    </section>
  )
}

function TransactionRow({ t, isAdmin, onEdit, onDelete }) {
  return (
    <tr className="border-b border-[var(--color-border)]/80 transition-colors motion-safe:transition-colors hover:bg-[var(--color-surface-2)]/80">
      <td className="whitespace-nowrap px-3 py-3 tabular-nums text-[var(--color-ink)]">
        {formatDate(t.date)}
      </td>
      <td className="px-3 py-3 text-[var(--color-ink)]">{t.category}</td>
      <td className="px-3 py-3">
        <span
          className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
            t.type === 'income'
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
              : 'bg-rose-500/15 text-rose-700 dark:text-rose-400'
          }`}
        >
          {t.type}
        </span>
      </td>
      <td
        className={`px-3 py-3 text-right font-medium tabular-nums ${
          t.type === 'income'
            ? 'text-emerald-600 dark:text-emerald-400'
            : 'text-[var(--color-ink)]'
        }`}
      >
        {t.type === 'income' ? '+' : '−'}
        {formatCurrency(t.amount)}
      </td>
      <td className="max-w-[200px] truncate px-3 py-3 text-[var(--color-muted)]">
        {t.note || '—'}
      </td>
      {isAdmin && (
        <td className="whitespace-nowrap px-3 py-3 text-right">
          <button
            type="button"
            onClick={() => onEdit(t)}
            className="mr-1 inline-flex rounded-lg p-2 text-[var(--color-muted)] hover:bg-[var(--color-surface-2)] hover:text-violet-600 dark:hover:text-violet-400"
            aria-label={`Edit transaction ${t.id}`}
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Delete this transaction?')) onDelete(t.id)
            }}
            className="inline-flex rounded-lg p-2 text-[var(--color-muted)] hover:bg-rose-500/10 hover:text-rose-600"
            aria-label={`Delete transaction ${t.id}`}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </td>
      )}
    </tr>
  )
}

function SortBtn({ label, active, dir, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1 rounded-lg px-1 py-0.5 font-medium hover:text-[var(--color-ink)] ${
        active ? 'text-violet-600 dark:text-violet-400' : ''
      }`}
    >
      {label}
      {active && (
        <span className="text-xs opacity-80" aria-hidden>
          {dir === 'asc' ? '↑' : '↓'}
        </span>
      )}
    </button>
  )
}
