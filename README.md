# Finance Dashboard

A **finance dashboard** UI built with **React**, **Vite**, and **JavaScript**. It uses mock data, **Zustand** for state, and a **simulated viewer/admin role** on the frontend (no backend).

---

## Core requirements (implementation map)

### 1. Dashboard overview

| Requirement | Implementation |
| --- | --- |
| Summary cards: **Total Balance**, **Income**, **Expenses** | `src/components/SummaryCards.jsx` — totals from all transactions via `useSummary()` in `src/hooks/useFinanceSelectors.js` |
| At least one **time-based** visualization (e.g. balance trend) | `src/components/ChartsSection.jsx` — **area chart** of running balance at month-end (last 6 months), `useBalanceTrend()` |
| At least one **categorical** visualization (e.g. spending breakdown) | Same file — **pie chart** of expenses by category, `useExpenseByCategory()` |

### 2. Transactions section

| Requirement | Implementation |
| --- | --- |
| **Date**, **Amount**, **Category**, **Type** (income / expense) | `src/components/TransactionsSection.jsx` — table columns; optional **note** column for context |
| **Simple filtering** | Filter by **type** (all / income / expense) and **category**; optional **Group by month** |
| **Sorting or search** | Sort by **date**, **amount**, or **category**; **search** matches category, note, type, and amount text |

### 3. Basic role-based UI (frontend simulation)

| Requirement | Implementation |
| --- | --- |
| **Viewer** can only see data | Viewer: no Add / Edit / Delete / Mock API / Reset; **RoleBanner** explains mode; **mutations no-op in store** when role ≠ admin |
| **Admin** can add or edit (and delete in UI) | Admin: modal add/edit, delete, mock API refresh, reset demo |
| Switch roles with **dropdown** (or similar) | `src/components/Header.jsx` — **role `<select>`** (Viewer / Admin) |

### 4. Insights section

| Requirement | Implementation |
| --- | --- |
| **Highest spending category** | `src/components/InsightsPanel.jsx` + `useInsights()` |
| **Monthly comparison** | Same — this month vs last month **expense** totals and **% change** |
| **Useful observations** | Same — bullet list (e.g. spend vs income ratio, month-over-month text) |

### 5. State management

Handled in **`src/store/useFinanceStore.js`** ([Zustand](https://github.com/pmndrs/zustand)):

- **Transactions** — list CRUD (admin-guarded)
- **Filters** — `filterType`, `filterCategory`, `search`, `groupByMonth`
- **Sort** — `sortField`, `sortDir`
- **Selected role** — `role`
- Also: **theme** (light / dark / system) for UX

**Persist** (optional enhancement): transactions, theme, and role saved to **`localStorage`** key `finance-dashboard-v1`.

Derived metrics (summary, charts, filtered list, insights) live in **`src/hooks/useFinanceSelectors.js`**.

### 6. UI and UX expectations

| Expectation | Implementation |
| --- | --- |
| Clean, readable design | Consistent spacing, typography, cards, and charts; violet accent system |
| **Responsive** layout | Tailwind grids and stacks (`sm:` / `lg:`); horizontal scroll on narrow screens for the table |
| **Empty / no data** handled | Empty copy when charts have no data; table message when there are no rows or no filter matches; insights placeholder when empty |

---

## Optional enhancements (included)

| Enhancement | Where |
| --- | --- |
| **Dark mode** | Header toggles + `ThemeSync.jsx` + `dark` class on `<html>` |
| **Data persistence** | Zustand `persist` → `localStorage` |
| **Mock API** | `src/api/mockApi.js` + **Mock API** button (admin) |
| **Animations / transitions** | `src/index.css` — main enter + modal pop; respects **`prefers-reduced-motion`** |
| **Export CSV / JSON** | `src/components/ExportMenu.jsx` |
| **Advanced filtering / grouping** | **Group by month** + category sort |

---

## Evaluation criteria (how this submission addresses them)

| # | Criterion | Notes |
| --- | --- | --- |
| **1** | Design and creativity | Card + chart layout, iconography, color semantics (income green, expense rose, accent violet) |
| **2** | Responsiveness | Flexible grids, sticky header, scrollable table region |
| **3** | Functionality | All core features + RBAC in UI and store; mock API path |
| **4** | User experience | **Skip to main content** link (`skip-to-main` in `index.css`, `#main-content` on `<main>`), role hints, empty states, confirmations on delete |
| **5** | Technical quality | Split by **components**, **store**, **hooks**, **data**, **api** |
| **6** | State management | Central Zustand store; selectors for derived data; persist for key prefs |
| **7** | Documentation | This README: setup, structure, requirement mapping |
| **8** | Attention to detail | Edge cases (empty data, no filter matches), motion preferences, admin guards |

---

## Getting started

```bash
cd finance-dashboard
npm install
npm run dev
```

Open the URL from the terminal (usually `http://localhost:5173`).

| Command | Description |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint |

---

## Project layout

| Path | Role |
| --- | --- |
| `src/store/useFinanceStore.js` | App state and actions |
| `src/hooks/useFinanceSelectors.js` | Filtered list, summaries, charts, insights |
| `src/data/mockTransactions.js` | Seed data and categories |
| `src/api/mockApi.js` | Simulated async fetch |
| `src/components/` | UI sections |

## Tech stack

- **Vite** — tooling
- **Tailwind CSS v4** — styling (`@tailwindcss/vite`)
- **Recharts** — charts
- **date-fns** — dates
- **lucide-react** — icons

## Assumptions

- Currency display: **USD** (`Intl.NumberFormat`).
- “This month” / “last month” use the **device’s current date**.

## License

For evaluation / portfolio use only.
