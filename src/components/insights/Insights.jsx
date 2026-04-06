import { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { getCategoryTotals, getMonthlyData, fmtMoney, CAT_COLORS } from '../../data/mockData';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, Tooltip,
} from 'recharts';

// ─── Insight Card ────────────────────────────────────────
function InsightCard({ icon, title, value, valueColor, desc, delay = 0 }) {
  const { theme } = useApp();
  const isDark = theme === 'dark';
  return (
    <div
      className={`rounded-xl border p-5 transition-colors ${isDark ? 'bg-[#111114] border-[#2a2a35]' : 'bg-white border-[#e2e2ec]'}`}
      style={{ animation: `fadeUp 0.35s ease ${delay}ms both` }}
    >
      <div className="text-2xl mb-3">{icon}</div>
      <p className={`text-[10px] tracking-[1.2px] uppercase font-mono mb-1.5 ${isDark ? 'text-[#5a5a72]' : 'text-[#8a8aaa]'}`}>{title}</p>
      <p className="font-display font-bold text-[20px] mb-1.5" style={{ color: valueColor }}>{value}</p>
      <p className={`text-[12.5px] leading-relaxed ${isDark ? 'text-[#9090a8]' : 'text-[#4a4a6a]'}`}>{desc}</p>
    </div>
  );
}

// ─── Category Bar ────────────────────────────────────────
function CategoryBar({ name, value, max, isDark }) {
  const pct = ((value / max) * 100).toFixed(1);
  return (
    <div className="flex items-center gap-3 mb-3">
      <span className={`text-[12px] w-24 shrink-0 ${isDark ? 'text-[#9090a8]' : 'text-[#4a4a6a]'}`}>{name}</span>
      <div className={`flex-1 h-1.5 rounded-full ${isDark ? 'bg-[#1f1f26]' : 'bg-gray-100'}`}>
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, background: CAT_COLORS[name] || '#9ca3af' }}
        />
      </div>
      <span className={`text-[11px] font-mono w-20 text-right shrink-0 ${isDark ? 'text-[#5a5a72]' : 'text-[#8a8aaa]'}`}>
        {fmtMoney(value)}
      </span>
    </div>
  );
}

// ─── Month Compare ────────────────────────────────────────
function MonthCompare({ label, income, expense, incDiff, expDiff, isDark }) {
  return (
    <div className={`rounded-xl p-4 ${isDark ? 'bg-[#18181d]' : 'bg-gray-50'}`}>
      <p className={`text-[10px] tracking-[1.2px] uppercase font-mono mb-4 ${isDark ? 'text-[#5a5a72]' : 'text-[#8a8aaa]'}`}>{label}</p>
      <div className="space-y-3">
        <div>
          <p className={`text-[11px] mb-0.5 ${isDark ? 'text-[#9090a8]' : 'text-[#4a4a6a]'}`}>Income</p>
          <div className="flex items-center gap-2">
            <span className="font-mono font-semibold text-[17px] text-[#34d399]">{fmtMoney(income)}</span>
            {incDiff !== undefined && (
              <span className={`text-[11px] font-mono px-1.5 py-0.5 rounded-full
                ${incDiff >= 0 ? 'bg-[rgba(52,211,153,0.12)] text-[#34d399]' : 'bg-[rgba(248,113,113,0.12)] text-[#f87171]'}
              `}>
                {incDiff >= 0 ? '+' : ''}{incDiff}%
              </span>
            )}
          </div>
        </div>
        <div>
          <p className={`text-[11px] mb-0.5 ${isDark ? 'text-[#9090a8]' : 'text-[#4a4a6a]'}`}>Expenses</p>
          <div className="flex items-center gap-2">
            <span className="font-mono font-semibold text-[17px] text-[#f87171]">{fmtMoney(expense)}</span>
            {expDiff !== undefined && (
              <span className={`text-[11px] font-mono px-1.5 py-0.5 rounded-full
                ${expDiff <= 0 ? 'bg-[rgba(52,211,153,0.12)] text-[#34d399]' : 'bg-[rgba(248,113,113,0.12)] text-[#f87171]'}
              `}>
                {expDiff >= 0 ? '+' : ''}{expDiff}%
              </span>
            )}
          </div>
        </div>
        <div>
          <p className={`text-[11px] mb-0.5 ${isDark ? 'text-[#9090a8]' : 'text-[#4a4a6a]'}`}>Net</p>
          <span className={`font-mono font-semibold text-[17px] ${income - expense >= 0 ? 'text-[#34d399]' : 'text-[#f87171]'}`}>
            {fmtMoney(income - expense)}
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Radar Tooltip ─────────────────────────────────────────
function RadarTooltip({ active, payload, isDark }) {
  if (!active || !payload?.length) return null;
  return (
    <div className={`px-3 py-2 rounded-lg border text-[12px] shadow-xl ${isDark ? 'bg-[#1f1f26] border-[#2a2a35] text-[#e8e8f0]' : 'bg-white border-[#e2e2ec] text-gray-800'}`}>
      <p className="font-mono text-[#9090a8] mb-0.5">{payload[0]?.payload?.category}</p>
      <p className="font-display font-bold" style={{ color: '#f0b429' }}>{fmtMoney(payload[0]?.value)}</p>
    </div>
  );
}

// ─── Main Insights Page ────────────────────────────────────
export default function Insights() {
  const { transactions, theme } = useApp();
  const isDark = theme === 'dark';

  const {
    catTotals, topCat, savingsRate, avgMonthlyExp,
    novData, decData, incDiff, expDiff,
    radarData,
  } = useMemo(() => {
    const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const catTotals = getCategoryTotals(transactions);
    const topCat = catTotals[0];
    const savingsRate = income > 0 ? ((income - expense) / income * 100).toFixed(1) : 0;
    const monthly = getMonthlyData(transactions);
    const avgMonthlyExp = monthly.reduce((s, m) => s + m.expenses, 0) / monthly.length;

    const novInc = transactions.filter(t => t.type === 'income' && t.date.startsWith('2024-11')).reduce((s, t) => s + t.amount, 0);
    const novExp = transactions.filter(t => t.type === 'expense' && t.date.startsWith('2024-11')).reduce((s, t) => s + t.amount, 0);
    const decInc = transactions.filter(t => t.type === 'income' && t.date.startsWith('2024-12')).reduce((s, t) => s + t.amount, 0);
    const decExp = transactions.filter(t => t.type === 'expense' && t.date.startsWith('2024-12')).reduce((s, t) => s + t.amount, 0);
    const incDiff = novInc ? +((decInc - novInc) / novInc * 100).toFixed(1) : 0;
    const expDiff = novExp ? +((decExp - novExp) / novExp * 100).toFixed(1) : 0;

    const radarData = catTotals.slice(0, 7).map(c => ({ category: c.name, value: c.value }));

    return { catTotals, topCat, savingsRate: +savingsRate, avgMonthlyExp, novData: { income: novInc, expense: novExp }, decData: { income: decInc, expense: decExp }, incDiff, expDiff, radarData };
  }, [transactions]);

  const savingsColor = savingsRate >= 20 ? '#34d399' : savingsRate >= 10 ? '#f0b429' : '#f87171';
  const maxCatVal = catTotals[0]?.value || 1;

  const textColor = isDark ? '#5a5a72' : '#8a8aaa';
  const gridColor = isDark ? '#2a2a35' : '#e2e2ec';

  return (
    <div style={{ animation: 'fadeUp 0.3s ease both' }}>
      <div className="mb-5">
        <h2 className="font-display font-semibold text-[18px]">Insights</h2>
        <p className={`text-[12px] mt-0.5 ${isDark ? 'text-[#9090a8]' : 'text-[#4a4a6a]'}`}>
          Observations from your financial data
        </p>
      </div>

      {/* Insight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 animate-stagger">
        <InsightCard
          icon="🏆" title="Highest Spending Category"
          value={topCat?.name || 'N/A'} valueColor={CAT_COLORS[topCat?.name] || '#9ca3af'}
          desc={`You've spent ${topCat ? fmtMoney(topCat.value) : '—'} on ${topCat?.name || 'N/A'} across all months — your biggest expense category.`}
          delay={0}
        />
        <InsightCard
          icon="💹" title="Savings Rate"
          value={`${savingsRate}%`} valueColor={savingsColor}
          desc={savingsRate >= 20 ? "Great job! You're saving more than 20% of income." : savingsRate >= 10 ? "Decent savings. Aim for 20%+ for financial health." : "Low savings rate. Consider cutting discretionary spending."}
          delay={60}
        />
        <InsightCard
          icon="📊" title="Avg Monthly Expense"
          value={fmtMoney(avgMonthlyExp)} valueColor={isDark ? '#e8e8f0' : '#0a0a18'}
          desc={`December spending of ${fmtMoney(decData.expense)} is ${decData.expense > avgMonthlyExp ? fmtMoney(decData.expense - avgMonthlyExp) + ' above' : fmtMoney(avgMonthlyExp - decData.expense) + ' below'} your 6-month average.`}
          delay={120}
        />
      </div>

      {/* Bottom two panels */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-4 mb-6">
        {/* Category spend bars */}
        <div className={`rounded-xl border p-5 transition-colors ${isDark ? 'bg-[#111114] border-[#2a2a35]' : 'bg-white border-[#e2e2ec]'}`}>
          <h3 className="font-display font-semibold text-[14px] mb-1">Category Spend Breakdown</h3>
          <p className={`text-[12px] mb-5 ${isDark ? 'text-[#9090a8]' : 'text-[#4a4a6a]'}`}>
            Total expenses per category — all time
          </p>
          {catTotals.map(c => (
            <CategoryBar key={c.name} name={c.name} value={c.value} max={maxCatVal} isDark={isDark} />
          ))}
        </div>

        {/* Monthly Comparison */}
        <div className={`rounded-xl border p-5 transition-colors ${isDark ? 'bg-[#111114] border-[#2a2a35]' : 'bg-white border-[#e2e2ec]'}`}>
          <h3 className="font-display font-semibold text-[14px] mb-1">Monthly Comparison</h3>
          <p className={`text-[12px] mb-5 ${isDark ? 'text-[#9090a8]' : 'text-[#4a4a6a]'}`}>
            November vs December 2024
          </p>
          <div className="grid grid-cols-2 gap-3">
            <MonthCompare label="November 2024" income={novData.income} expense={novData.expense} isDark={isDark} />
            <MonthCompare label="December 2024" income={decData.income} expense={decData.expense} incDiff={incDiff} expDiff={expDiff} isDark={isDark} />
          </div>
        </div>
      </div>

      {/* Radar chart */}
      <div className={`rounded-xl border p-5 transition-colors ${isDark ? 'bg-[#111114] border-[#2a2a35]' : 'bg-white border-[#e2e2ec]'}`}>
        <h3 className="font-display font-semibold text-[14px] mb-1">Spending Pattern Radar</h3>
        <p className={`text-[12px] mb-4 ${isDark ? 'text-[#9090a8]' : 'text-[#4a4a6a]'}`}>
          Visual shape of your expense categories
        </p>
        <ResponsiveContainer width="100%" height={260}>
          <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="75%">
            <PolarGrid stroke={gridColor} />
            <PolarAngleAxis dataKey="category" tick={{ fill: textColor, fontSize: 11, fontFamily: 'DM Mono' }} />
            <PolarRadiusAxis tick={{ fill: textColor, fontSize: 10 }} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
            <Radar dataKey="value" stroke="#f0b429" fill="#f0b429" fillOpacity={0.15} strokeWidth={2} />
            <Tooltip content={<RadarTooltip isDark={isDark} />} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
