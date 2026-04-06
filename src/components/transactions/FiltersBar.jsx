import { CATEGORIES, MONTHS } from '../../data/mockData';
import { useApp } from '../../context/AppContext';

export default function FiltersBar({ filters, onClear }) {
  const { theme } = useApp();
  const isDark = theme === 'dark';

  const inputCls = `px-3 py-2 rounded-lg border text-[13px] outline-none transition-all cursor-pointer
    ${isDark
      ? 'bg-[#111114] border-[#2a2a35] text-[#e8e8f0] focus:border-[#f0b429] placeholder:text-[#5a5a72]'
      : 'bg-white border-[#e2e2ec] text-gray-800 focus:border-amber-400 placeholder:text-gray-400'
    }`;

  return (
    <div className="flex flex-wrap gap-2.5 mb-4">
      {/* Search */}
      <div className="relative flex-1 min-w-[200px]">
        <span className={`absolute left-2.5 top-1/2 -translate-y-1/2 ${isDark ? 'text-[#5a5a72]' : 'text-gray-400'}`}>
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="7" cy="7" r="5" /><path d="M11 11l3 3" />
          </svg>
        </span>
        <input
          value={filters.search}
          onChange={e => filters.setSearch(e.target.value)}
          placeholder="Search transactions…"
          className={`${inputCls} pl-8 w-full`}
        />
      </div>

      <select value={filters.typeFilter} onChange={e => filters.setTypeFilter(e.target.value)} className={inputCls}>
        <option value="">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <select value={filters.categoryFilter} onChange={e => filters.setCategoryFilter(e.target.value)} className={inputCls}>
        <option value="">All Categories</option>
        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
      </select>

      <select value={filters.monthFilter} onChange={e => filters.setMonthFilter(e.target.value)} className={inputCls}>
        <option value="">All Months</option>
        {MONTHS.map(m => <option key={m.key} value={m.key}>{m.label}</option>)}
      </select>

      <button
        onClick={onClear}
        className={`px-3 py-2 rounded-lg border text-[12.5px] font-medium transition-all
          ${isDark ? 'border-[#2a2a35] text-[#9090a8] hover:bg-[#18181d] hover:text-[#e8e8f0]' : 'border-[#e2e2ec] text-[#4a4a6a] hover:bg-gray-50'}
        `}
      >
        Clear
      </button>
    </div>
  );
}
