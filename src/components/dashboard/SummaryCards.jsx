import { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { fmtMoney } from '../../data/mockData';

function SummaryCard({ label, value, sub, pillText, pillUp, accentColor, icon, iconBg, delay = 0 }) {
  const { theme } = useApp();
  const isDark = theme === 'dark';

  return (
    <div
      className={`relative overflow-hidden rounded-xl border p-5 transition-all duration-200 hover:translate-y-[-2px] cursor-default
        ${isDark ? 'bg-[#111114] border-[#2a2a35] hover:border-[#353545]' : 'bg-white border-[#e2e2ec] hover:border-[#d0d0de]'}
      `}
      style={{ animation: `fadeUp 0.4s ease ${delay}ms both` }}
    >
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: accentColor }} />

      <p className={`text-[11px] tracking-[1.2px] uppercase font-mono mb-2.5 ${isDark ? 'text-[#5a5a72]' : 'text-[#8a8aaa]'}`}>
        {label}
      </p>
      <p className="font-display font-bold text-[26px] tracking-tight leading-none">
        {value}
      </p>
      <div className={`flex items-center gap-1.5 mt-2 text-[12px] ${isDark ? 'text-[#9090a8]' : 'text-[#4a4a6a]'}`}>
        <span>{sub}</span>
        <span className={`px-1.5 py-0.5 rounded-full text-[11px] font-mono
          ${pillUp
            ? 'bg-[rgba(52,211,153,0.12)] text-[#34d399]'
            : 'bg-[rgba(248,113,113,0.12)] text-[#f87171]'
          }
        `}>
          {pillText}
        </span>
      </div>

      {/* Icon */}
      <div
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold hidden sm:flex"
        style={{ background: iconBg, color: accentColor }}
      >
        {icon}
      </div>
    </div>
  );
}

export default function SummaryCards() {
  const { transactions } = useApp();

  const stats = useMemo(() => {
    const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const balance = income - expense;
    const decExp = transactions.filter(t => t.type === 'expense' && t.date.startsWith('2024-12')).reduce((s, t) => s + t.amount, 0);
    const novExp = transactions.filter(t => t.type === 'expense' && t.date.startsWith('2024-11')).reduce((s, t) => s + t.amount, 0);
    const expDiff = novExp ? ((decExp - novExp) / novExp * 100).toFixed(1) : 0;
    const decTx = transactions.filter(t => t.date.startsWith('2024-12')).length;

    return { income, expense, balance, expDiff: parseFloat(expDiff), decTx };
  }, [transactions]);

  const cards = [
    {
      label: 'Total Balance', value: fmtMoney(stats.balance),
      sub: 'All time net', pillText: stats.balance >= 0 ? `+${fmtMoney(stats.balance)}` : fmtMoney(stats.balance),
      pillUp: stats.balance >= 0,
      accentColor: '#f0b429', icon: '₹', iconBg: 'rgba(240,180,41,0.12)',
    },
    {
      label: 'Total Income', value: fmtMoney(stats.income),
      sub: `${transactions.filter(t => t.type === 'income').length} transactions`, pillText: '↑ Credit',
      pillUp: true,
      accentColor: '#34d399', icon: '↑', iconBg: 'rgba(52,211,153,0.12)',
    },
    {
      label: 'Total Expenses', value: fmtMoney(stats.expense),
      sub: 'Dec vs Nov', pillText: `${stats.expDiff >= 0 ? '+' : ''}${stats.expDiff}%`,
      pillUp: stats.expDiff < 0,
      accentColor: '#f87171', icon: '↓', iconBg: 'rgba(248,113,113,0.12)',
    },
    {
      label: 'Transactions', value: transactions.length,
      sub: 'Total records', pillText: `${stats.decTx} this month`,
      pillUp: true,
      accentColor: '#60a5fa', icon: '⟷', iconBg: 'rgba(96,165,250,0.12)',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6 animate-stagger">
      {cards.map((c, i) => (
        <SummaryCard key={c.label} {...c} delay={i * 60} />
      ))}
    </div>
  );
}
