# Ledger — Finance Dashboard

A production-grade React finance dashboard built with **React 18**, **Tailwind CSS**, **Material UI** (tables), and **Recharts** (charts). Fully component-based, with global state via Context API.

---

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# → http://localhost:5173

# Production build
npm run build
npm run preview
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS v3 |
| Tables | Material UI v5 (`@mui/material`) |
| Charts | Recharts v2 |
| State | React Context API + `useState` / `useMemo` |
| Persistence | `localStorage` |
| Fonts | Syne (display) · DM Sans (body) · DM Mono (data) |

---

## Project Structure

```
src/
├── main.jsx                        # Entry point
├── App.jsx                         # Root layout + routing
├── index.css                       # Tailwind + global overrides
│
├── context/
│   └── AppContext.jsx              # Global state: transactions, role, theme, toasts
│
├── hooks/
│   └── useTransactionFilters.js   # Filter/sort/pagination logic
│
├── data/
│   └── mockData.js                # Mock data generator, constants, formatters
│
└── components/
    ├── layout/
    │   ├── Sidebar.jsx            # Navigation + role switcher
    │   └── Topbar.jsx             # Header, theme toggle, export, add button
    │
    ├── shared/
    │   └── Toast.jsx              # Global notification toast
    │
    ├── dashboard/
    │   ├── Dashboard.jsx          # Dashboard page (assembles charts)
    │   ├── SummaryCards.jsx       # 4 KPI cards (Balance, Income, Expenses, Count)
    │   ├── BalanceChart.jsx       # Recharts AreaChart — running balance trend
    │   ├── SpendingDonut.jsx      # Recharts PieChart — category breakdown
    │   └── MonthlyBarChart.jsx    # Recharts BarChart — income vs expenses
    │
    ├── transactions/
    │   ├── Transactions.jsx       # Transactions page
    │   ├── FiltersBar.jsx         # Search + dropdowns for filter/sort
    │   ├── TransactionTable.jsx   # MUI Table with sort, pagination
    │   └── TransactionModal.jsx   # Add/Edit transaction form modal
    │
    └── insights/
        └── Insights.jsx           # Insight cards, category bars, month compare, radar
```

---

## Features

### Dashboard
- **4 Summary Cards** — Total Balance, Income, Expenses, Transaction Count
- **Balance Trend** (AreaChart) — 6-month running balance
- **Spending Donut** (PieChart) — December category breakdown
- **Monthly Bar Chart** — Income vs Expenses across 6 months

### Transactions
- MUI `Table` with `TableSortLabel` on all columns
- MUI `TablePagination` (5/10/25/50 rows per page)
- Live search, type/category/month filters
- Add / Edit / Delete (Admin only) with form validation
- Stagger animation on row render

### Insights
- Highest spending category
- Savings rate with contextual feedback
- Average monthly expense vs current month
- Category spend bar chart (all time)
- November vs December comparison with % diff badges
- RadarChart of spending pattern across top categories

### Role-Based UI
Switch via the **sidebar dropdown**:

| Feature | Admin | Viewer |
|---|---|---|
| View all data | ✅ | ✅ |
| Add transaction | ✅ | ❌ |
| Edit transaction | ✅ | ❌ |
| Delete transaction | ✅ | ❌ |
| Export data | ✅ | ✅ |

### Other
- **Dark / Light mode** — toggle from topbar, persisted
- **Export CSV / JSON** — exports full transaction list
- **localStorage persistence** — data survives page refresh
- **Responsive** — sidebar drawer on mobile, adaptive grid layouts
- **Toast notifications** — success/error/info feedback

---

## State Management

All global state is in `AppContext.jsx`:

```js
{
  transactions,         // array — persisted in localStorage
  role,                 // 'admin' | 'viewer'
  theme,                // 'dark' | 'light'
  page,                 // current page
  toast,                // { message, type } | null
  isAdmin,              // derived boolean

  addTransaction,       // (tx) => void
  updateTransaction,    // (id, data) => void
  deleteTransaction,    // (id) => void
  showToast,            // (msg, type) => void
  setRole,
  setTheme,
  setPage,
}
```

Filter/sort/pagination state is **local** to the Transactions page via the `useTransactionFilters` custom hook, keeping it decoupled from global state.

---

## Mock Data

90+ auto-generated transactions across Jul–Dec 2024 covering 10 categories: Food, Transport, Entertainment, Shopping, Utilities, Healthcare, Salary, Freelance, Investment, Other.

Data is generated once, saved to `localStorage`, and mutated via context actions.
