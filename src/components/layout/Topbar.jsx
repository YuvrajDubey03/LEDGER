import { useState } from 'react';
import { useApp } from '../../context/AppContext';

const PAGE_TITLES = { dashboard: 'Overview', transactions: 'Transactions', insights: 'Insights' };

export default function Topbar({ onMenuClick, onAddTransaction }) {
  const { page, theme, setTheme, isAdmin, transactions, showToast } = useApp();
  const isDark = theme === 'dark';
  const [exportOpen, setExportOpen] = useState(false);

  const toggleTheme = () => setTheme(isDark ? 'light' : 'dark');

  const exportData = (format) => {
    setExportOpen(false);
    if (format === 'csv') {
      const rows = ['Date,Description,Category,Type,Amount',
        ...transactions.map(t => `${t.date},"${t.description}",${t.category},${t.type},${t.amount}`)
      ].join('\n');
      download(new Blob([rows], { type: 'text/csv' }), 'ledger.csv');
    } else {
      download(new Blob([JSON.stringify(transactions, null, 2)], { type: 'application/json' }), 'ledger.json');
    }
    showToast(`Exported ${transactions.length} transactions as ${format.toUpperCase()}`, 'success');
  };

  const download = (blob, name) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
  };

  return (
    <header className={`sticky top-0 z-50 h-[60px] flex items-center justify-between px-8
      border-b backdrop-blur-md transition-colors duration-300
      ${isDark ? 'bg-[rgba(10,10,12,0.92)] border-[#2a2a35]' : 'bg-[rgba(244,244,247,0.92)] border-[#e2e2ec]'}
    `}>
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className={`md:hidden p-2 rounded-lg border ${isDark ? 'border-[#2a2a35] text-[#9090a8] hover:bg-[#18181d]' : 'border-[#e2e2ec] text-[#4a4a6a] hover:bg-gray-100'}`}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M2 4h12M2 8h12M2 12h12" />
          </svg>
        </button>
        <h1 className="font-display font-semibold text-[17px] tracking-tight">
          {PAGE_TITLES[page]}
        </h1>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Export */}
        <div className="relative">
          <button
            onClick={() => setExportOpen(v => !v)}
            className={`flex items-center gap-1.5 px-3 py-[7px] rounded-lg border text-[12.5px] font-medium transition-all
              ${isDark ? 'border-[#2a2a35] bg-[#18181d] text-[#9090a8] hover:border-[#353545] hover:text-[#e8e8f0]' : 'border-[#e2e2ec] bg-white text-[#4a4a6a] hover:bg-gray-50'}
            `}
          >
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M8 2v9M5 8l3 3 3-3" /><path d="M3 13h10" />
            </svg>
            <span className="hidden sm:inline">Export</span>
          </button>
          {exportOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setExportOpen(false)} />
              <div className={`absolute right-0 top-[calc(100%+6px)] z-50 rounded-lg border p-1.5 min-w-[140px] shadow-xl
                ${isDark ? 'bg-[#111114] border-[#2a2a35]' : 'bg-white border-[#e2e2ec]'}
              `}>
                {['csv', 'json'].map(f => (
                  <button key={f} onClick={() => exportData(f)}
                    className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-md text-[12.5px] transition-all
                      ${isDark ? 'text-[#9090a8] hover:bg-[#18181d] hover:text-[#e8e8f0]' : 'text-[#4a4a6a] hover:bg-gray-50 hover:text-gray-900'}
                    `}>
                    {f.toUpperCase()}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          title="Toggle theme"
          className={`w-9 h-9 flex items-center justify-center rounded-lg border transition-all
            ${isDark ? 'border-[#2a2a35] text-[#9090a8] hover:bg-[#18181d] hover:text-[#e8e8f0]' : 'border-[#e2e2ec] text-[#4a4a6a] hover:bg-gray-100'}
          `}
        >
          {isDark
            ? <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="8" cy="8" r="3" /><path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3.05 3.05l1.06 1.06M11.89 11.89l1.06 1.06M3.05 12.95l1.06-1.06M11.89 4.11l1.06-1.06" /></svg>
            : <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor"><path d="M8 3a5 5 0 1 0 5 5A5 5 0 0 0 8 3z" /></svg>
          }
        </button>

        {/* Add Transaction — admin only */}
        {isAdmin && (
          <button
            onClick={onAddTransaction}
            className="flex items-center gap-1.5 px-3 py-[7px] rounded-lg bg-[#f0b429] text-[#0a0a0c] text-[12.5px] font-semibold hover:bg-[#fcd34d] transition-colors"
          >
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M8 2v12M2 8h12" />
            </svg>
            <span className="hidden sm:inline">Add Transaction</span>
          </button>
        )}
      </div>
    </header>
  );
}
