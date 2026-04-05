import { FileJson, Table } from 'lucide-react'
import { useFinanceStore } from '../store/useFinanceStore'

export function ExportMenu() {
  const transactions = useFinanceStore((s) => s.transactions)

  function downloadJson() {
    const blob = new Blob([JSON.stringify(transactions, null, 2)], {
      type: 'application/json',
    })
    triggerDownload(blob, 'transactions.json')
  }

  function downloadCsv() {
    const headers = ['id', 'date', 'amount', 'category', 'type', 'note']
    const rows = transactions.map((t) =>
      headers.map((h) => csvEscape(String(t[h] ?? ''))).join(',')
    )
    const csv = [headers.join(','), ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
    triggerDownload(blob, 'transactions.csv')
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={downloadCsv}
        disabled={transactions.length === 0}
        className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm font-medium text-[var(--color-ink)] transition hover:bg-[var(--color-surface-2)] disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Table className="h-4 w-4" aria-hidden />
        Export CSV
      </button>
      <button
        type="button"
        onClick={downloadJson}
        disabled={transactions.length === 0}
        className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm font-medium text-[var(--color-ink)] transition hover:bg-[var(--color-surface-2)] disabled:cursor-not-allowed disabled:opacity-50"
      >
        <FileJson className="h-4 w-4" aria-hidden />
        Export JSON
      </button>
    </div>
  )
}

function csvEscape(s) {
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`
  return s
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
