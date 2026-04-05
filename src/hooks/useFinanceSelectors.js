import { useMemo } from 'react'
import {
  subMonths,
  format,
  startOfMonth,
  endOfMonth,
  isWithinInterval,
  parseISO,
} from 'date-fns'

/** For optional “group by month” table view */
export function buildMonthGroups(rows) {
  const map = new Map()
  for (const t of rows) {
    const k = t.date.slice(0, 7)
    if (!map.has(k)) map.set(k, [])
    map.get(k).push(t)
  }
  const keys = [...map.keys()].sort((a, b) => b.localeCompare(a))
  return keys.map((k) => ({
    key: k,
    label: format(parseISO(`${k}-01`), 'MMMM yyyy'),
    rows: map.get(k),
  }))
}
import { useFinanceStore } from '../store/useFinanceStore'

function compareField(a, b, field, dir) {
  const mult = dir === 'asc' ? 1 : -1
  if (field === 'date') {
    return a.date.localeCompare(b.date) * mult
  }
  if (field === 'amount') {
    return (a.amount - b.amount) * mult
  }
  if (field === 'category') {
    return a.category.localeCompare(b.category) * mult
  }
  return 0
}

export function useFilteredSortedTransactions() {
  const transactions = useFinanceStore((s) => s.transactions)
  const filterType = useFinanceStore((s) => s.filterType)
  const filterCategory = useFinanceStore((s) => s.filterCategory)
  const search = useFinanceStore((s) => s.search)
  const sortField = useFinanceStore((s) => s.sortField)
  const sortDir = useFinanceStore((s) => s.sortDir)

  return useMemo(() => {
    const q = search.trim().toLowerCase()
    let list = transactions.filter((t) => {
      if (filterType !== 'all' && t.type !== filterType) return false
      if (filterCategory !== 'all' && t.category !== filterCategory)
        return false
      if (q) {
        const hay =
          `${t.category} ${t.note} ${t.type} ${String(t.amount)}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
    list = [...list].sort((a, b) => compareField(a, b, sortField, sortDir))
    return list
  }, [
    transactions,
    filterType,
    filterCategory,
    search,
    sortField,
    sortDir,
  ])
}

export function useSummary() {
  const transactions = useFinanceStore((s) => s.transactions)
  return useMemo(() => {
    let income = 0
    let expense = 0
    for (const t of transactions) {
      if (t.type === 'income') income += t.amount
      else expense += t.amount
    }
    return {
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense,
    }
  }, [transactions])
}

/** Last N months end-of-month running balance for line chart */
export function useBalanceTrend(monthCount = 6) {
  const transactions = useFinanceStore((s) => s.transactions)
  return useMemo(() => {
    const sorted = [...transactions].sort((a, b) =>
      a.date.localeCompare(b.date)
    )
    let running = 0
    /** @type {Map<string, number>} */
    const monthEndBalance = new Map()
    for (const t of sorted) {
      running += t.type === 'income' ? t.amount : -t.amount
      monthEndBalance.set(t.date.slice(0, 7), running)
    }
    const sortedMonths = [...monthEndBalance.keys()].sort()

    const now = new Date()
    const points = []
    for (let i = monthCount - 1; i >= 0; i--) {
      const d = subMonths(now, i)
      const key = format(d, 'yyyy-MM')
      const label = format(d, 'MMM yyyy')
      let balance = monthEndBalance.get(key)
      if (balance === undefined) {
        let last = 0
        for (const m of sortedMonths) {
          if (m <= key) last = monthEndBalance.get(m)
        }
        balance = last
      }
      points.push({ month: label, balance })
    }
    return points
  }, [transactions, monthCount])
}

export function useExpenseByCategory() {
  const transactions = useFinanceStore((s) => s.transactions)
  return useMemo(() => {
    const map = new Map()
    for (const t of transactions) {
      if (t.type !== 'expense') continue
      map.set(t.category, (map.get(t.category) || 0) + t.amount)
    }
    return [...map.entries()]
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
  }, [transactions])
}

export function useInsights() {
  const transactions = useFinanceStore((s) => s.transactions)
  return useMemo(() => {
    const expenseByCat = new Map()
    let income = 0
    let expense = 0
    for (const t of transactions) {
      if (t.type === 'income') income += t.amount
      else {
        expense += t.amount
        expenseByCat.set(
          t.category,
          (expenseByCat.get(t.category) || 0) + t.amount
        )
      }
    }

    let highestCategory = null
    let highestAmount = 0
    for (const [cat, amt] of expenseByCat) {
      if (amt > highestAmount) {
        highestAmount = amt
        highestCategory = cat
      }
    }

    const now = new Date()
    const thisStart = startOfMonth(now)
    const thisEnd = endOfMonth(now)
    const prevMonth = subMonths(now, 1)
    const prevStart = startOfMonth(prevMonth)
    const prevEnd = endOfMonth(prevMonth)

    let expenseThis = 0
    let expensePrev = 0
    for (const t of transactions) {
      if (t.type !== 'expense') continue
      const d = parseISO(t.date + 'T12:00:00')
      if (isWithinInterval(d, { start: thisStart, end: thisEnd }))
        expenseThis += t.amount
      if (isWithinInterval(d, { start: prevStart, end: prevEnd }))
        expensePrev += t.amount
    }

    const pctChange =
      expensePrev > 0
        ? Math.round(
            ((expenseThis - expensePrev) / expensePrev) * 100
          )
        : expenseThis > 0
          ? 100
          : 0

    const observations = []
    if (highestCategory && highestAmount > 0) {
      observations.push(
        `Largest share of spending is ${highestCategory} (${highestAmount.toFixed(0)} USD total).`
      )
    }
    if (expensePrev > 0 || expenseThis > 0) {
      observations.push(
        pctChange === 0
          ? 'This month’s spending matches last month.'
          : pctChange > 0
            ? `Spending is up ${pctChange}% vs last month.`
            : `Spending is down ${Math.abs(pctChange)}% vs last month.`
      )
    }
    if (income > 0 && expense > 0) {
      const ratio = (expense / income) * 100
      observations.push(
        `You are spending about ${ratio.toFixed(0)}% of total income recorded.`
      )
    }

    return {
      highestCategory,
      highestAmount,
      expenseThisMonth: expenseThis,
      expenseLastMonth: expensePrev,
      monthOverMonthPct: pctChange,
      observations,
    }
  }, [transactions])
}
