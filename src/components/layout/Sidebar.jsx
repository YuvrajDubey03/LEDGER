import { useApp } from '../../context/AppContext';

const NAV_ITEMS = [
  {
    id: 'dashboard', label: 'Overview',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="1" y="1" width="6" height="6" rx="1.5" /><rect x="9" y="1" width="6" height="6" rx="1.5" />
        <rect x="1" y="9" width="6" height="6" rx="1.5" /><rect x="9" y="9" width="6" height="6" rx="1.5" />
      </svg>
    ),
  },
  {
    id: 'transactions', label: 'Transactions',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2 4h12M2 8h8M2 12h5" /><path d="M13 9l-2 2 2 2" /><path d="M11 11h4" />
      </svg>
    ),
  },
  {
    id: 'insights', label: 'Insights',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2 12l4-4 3 3 5-6" />
        <circle cx="2" cy="12" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export default function Sidebar({ onClose }) {
  const { page, setPage, role, setRole, theme } = useApp();
  const isDark = theme === 'dark';

  const navigate = (id) => { setPage(id); onClose?.(); };

  return (
    <aside className={`flex flex-col h-full w-[220px] shrink-0
      ${isDark ? 'bg-[#111114] border-r border-[#2a2a35]' : 'bg-white border-r border-[#e2e2ec]'}
    `}>
      {/* Logo */}
      <div className={`flex items-center gap-2.5 px-5 py-6 border-b ${isDark ? 'border-[#2a2a35]' : 'border-[#e2e2ec]'}`}>
        <div className="w-8 h-8 rounded-lg bg-[#f0b429] flex items-center justify-center font-display font-black text-base text-[#0a0a0c]">
          L
        </div>
        <span className="font-display font-bold text-[18px] tracking-tight">Ledger</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5">
        <p className={`text-[10px] tracking-[1.5px] uppercase font-mono px-2 py-3 ${isDark ? 'text-[#5a5a72]' : 'text-[#8a8aaa]'}`}>
          Main
        </p>
        {NAV_ITEMS.map(item => {
          const active = page === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13.5px] font-medium transition-all duration-150 border
                ${active
                  ? isDark
                    ? 'bg-[rgba(240,180,41,0.12)] text-[#f0b429] border-[rgba(240,180,41,0.2)]'
                    : 'bg-amber-50 text-amber-600 border-amber-200'
                  : isDark
                    ? 'text-[#9090a8] border-transparent hover:bg-[#18181d] hover:text-[#e8e8f0]'
                    : 'text-[#4a4a6a] border-transparent hover:bg-gray-50 hover:text-gray-900'
                }
              `}
            >
              {item.icon}
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Footer — Role Selector */}
      <div className={`p-4 border-t ${isDark ? 'border-[#2a2a35]' : 'border-[#e2e2ec]'}`}>
        <p className={`text-[10px] tracking-[1.5px] uppercase font-mono mb-2 ${isDark ? 'text-[#5a5a72]' : 'text-[#8a8aaa]'}`}>
          Role
        </p>
        <select
          value={role}
          onChange={e => setRole(e.target.value)}
          className={`w-full px-3 py-2 rounded-lg text-[13px] border cursor-pointer outline-none appearance-none
            ${isDark
              ? 'bg-[#18181d] border-[#2a2a35] text-[#e8e8f0]'
              : 'bg-gray-50 border-[#e2e2ec] text-gray-800'
            }
          `}
        >
          <option value="admin">Admin</option>
          <option value="viewer">Viewer</option>
        </select>
        <div className={`mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono
          ${role === 'admin'
            ? 'bg-[rgba(240,180,41,0.12)] text-[#f0b429]'
            : 'bg-[rgba(96,165,250,0.12)] text-[#60a5fa]'
          }
        `}>
          <span className="w-1.5 h-1.5 rounded-full bg-current" />
          {role === 'admin' ? 'Admin Access' : 'Viewer Only'}
        </div>
      </div>
    </aside>
  );
}
