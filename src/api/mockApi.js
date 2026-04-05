import { mockTransactions } from '../data/mockTransactions'

/**
 * Simulates a network request returning the demo transaction list.
 * Useful to demonstrate async data loading without a backend.
 */
export function fetchMockTransactions(delayMs = 700) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ok: true,
        data: mockTransactions.map((t) => ({ ...t })),
      })
    }, delayMs)
  })
}
