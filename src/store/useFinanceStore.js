import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { mockTransactions } from '../data/mockTransactions'

function newId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export const useFinanceStore = create(
  persist(
    (set, get) => ({
      transactions: [...mockTransactions],
      role: 'admin',
      filterType: 'all',
      filterCategory: 'all',
      search: '',
      sortField: 'date',
      sortDir: 'desc',
      /** Group table rows under month headings (optional enhancement) */
      groupByMonth: false,
      /** 'system' | 'light' | 'dark' */
      theme: 'system',

      setRole: (role) => set({ role }),
      setFilterType: (filterType) => set({ filterType }),
      setFilterCategory: (filterCategory) => set({ filterCategory }),
      setSearch: (search) => set({ search }),
      setSort: (sortField, sortDir) => set({ sortField, sortDir }),
      setGroupByMonth: (groupByMonth) => set({ groupByMonth }),
      setTheme: (theme) => set({ theme }),

      addTransaction: (payload) => {
        if (get().role !== 'admin') return
        const row = {
          id: newId(),
          date: payload.date,
          amount: Number(payload.amount),
          category: payload.category,
          type: payload.type,
          note: payload.note?.trim() || '',
        }
        set((s) => ({ transactions: [row, ...s.transactions] }))
      },

      updateTransaction: (id, payload) => {
        if (get().role !== 'admin') return
        set((s) => ({
          transactions: s.transactions.map((t) =>
            t.id === id
              ? {
                  ...t,
                  date: payload.date,
                  amount: Number(payload.amount),
                  category: payload.category,
                  type: payload.type,
                  note: payload.note?.trim() || '',
                }
              : t
          ),
        }))
      },

      deleteTransaction: (id) => {
        if (get().role !== 'admin') return
        set((s) => ({
          transactions: s.transactions.filter((t) => t.id !== id),
        }))
      },

      resetToDemoData: () => {
        if (get().role !== 'admin') return
        set({ transactions: [...mockTransactions] })
      },
    }),
    {
      name: 'finance-dashboard-v1',
      partialize: (state) => ({
        transactions: state.transactions,
        theme: state.theme,
        role: state.role,
      }),
    }
  )
)
