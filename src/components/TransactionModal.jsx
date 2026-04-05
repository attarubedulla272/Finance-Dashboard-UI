import { useState } from 'react'
import { X } from 'lucide-react'
import { CATEGORIES } from '../data/mockTransactions'

const emptyForm = {
  date: '',
  amount: '',
  category: 'Food',
  type: 'expense',
  note: '',
}

function buildFormState(initial) {
  if (initial) {
    return {
      date: initial.date,
      amount: String(initial.amount),
      category: initial.category,
      type: initial.type,
      note: initial.note || '',
    }
  }
  const today = new Date().toISOString().slice(0, 10)
  return { ...emptyForm, date: today, category: 'Food' }
}

export function TransactionModal({ onClose, onSave, initial, title }) {
  const [form, setForm] = useState(() => buildFormState(initial))
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const amount = parseFloat(form.amount)
    if (!form.date) {
      setError('Pick a date.')
      return
    }
    if (Number.isNaN(amount) || amount <= 0) {
      setError('Enter a positive amount.')
      return
    }
    setError('')
    onSave({
      date: form.date,
      amount,
      category: form.category,
      type: form.type,
      note: form.note,
    })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="motion-safe:modal-pop max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id="modal-title" className="text-lg font-semibold text-[var(--color-ink)]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[var(--color-muted)] hover:bg-[var(--color-surface-2)] hover:text-[var(--color-ink)]"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label htmlFor="tx-date" className="text-sm font-medium text-[var(--color-ink)]">
              Date
            </label>
            <input
              id="tx-date"
              type="date"
              required
              value={form.date}
              onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-[var(--color-ink)] outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>
          <div>
            <label htmlFor="tx-amount" className="text-sm font-medium text-[var(--color-ink)]">
              Amount
            </label>
            <input
              id="tx-amount"
              type="number"
              step="0.01"
              min="0"
              required
              value={form.amount}
              onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-[var(--color-ink)] outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="tx-type" className="text-sm font-medium text-[var(--color-ink)]">
                Type
              </label>
              <select
                id="tx-type"
                value={form.type}
                onChange={(e) =>
                  setForm((f) => ({ ...f, type: e.target.value }))
                }
                className="mt-1 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-[var(--color-ink)] outline-none focus:ring-2 focus:ring-violet-500"
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div>
              <label htmlFor="tx-cat" className="text-sm font-medium text-[var(--color-ink)]">
                Category
              </label>
              <select
                id="tx-cat"
                value={form.category}
                onChange={(e) =>
                  setForm((f) => ({ ...f, category: e.target.value }))
                }
                className="mt-1 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-[var(--color-ink)] outline-none focus:ring-2 focus:ring-violet-500"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="tx-note" className="text-sm font-medium text-[var(--color-ink)]">
              Note
            </label>
            <input
              id="tx-note"
              type="text"
              value={form.note}
              onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
              placeholder="Optional"
              className="mt-1 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-2 text-[var(--color-ink)] outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          {error && (
            <p className="text-sm text-rose-600 dark:text-rose-400" role="alert">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2 text-sm font-medium text-[var(--color-muted)] hover:bg-[var(--color-surface-2)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-violet-700 dark:bg-violet-500 dark:hover:bg-violet-600"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
