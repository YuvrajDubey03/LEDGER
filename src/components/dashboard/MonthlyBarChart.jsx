import { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { getMonthlyData } from '../../data/mockData';

function CustomTooltip({ active, payload, label, isDark }) {
  if (!active || !payload?.length) return null;
  return (
    <div className={`px-3 py-2.5 rounded-lg border text-[12px] shadow-xl ${isDark ? 'bg-[#1f1f26] border-[#2a2a35] text-[#e8e8f0]' : 'bg-white border-[#e2e2ec] text-gray-800'}`}>
      <p className="font-mono text-[#9090a8] mb-1.5">{label}</p>
      {payload.map(p => (
        <p key={p.name} className="font-mono" style={{ color: p.fill }}>
          {p.name}: ₹{p.value.toLocaleString('en-IN')}
        </p>
      ))}
    </div>
  );
}

function CustomLegend({ payload, isDark }) {
  return (
    <div className="flex justify-center gap-5 mt-1">
      {payload?.map(entry => (
        <div key={entry.value} className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: entry.color }} />
          <span className={`text-[11px] font-mono ${isDark ? 'text-[#9090a8]' : 'text-[#4a4a6a]'}`}>{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function MonthlyBarChart() {
  const { transactions, theme } = useApp();
  const isDark = theme === 'dark';
  const data = useMemo(() => getMonthlyData(transactions), [transactions]);

  const gridColor = isDark ? '#2a2a35' : '#e2e2ec';
  const textColor = isDark ? '#5a5a72' : '#8a8aaa';

  return (
    <div className={`rounded-xl border p-5 transition-colors ${isDark ? 'bg-[#111114] border-[#2a2a35]' : 'bg-white border-[#e2e2ec]'}`}>
      <h3 className="font-display font-semibold text-[14px] mb-1">Monthly Income vs Expenses</h3>
      <p className={`text-[12px] mb-5 ${isDark ? 'text-[#9090a8]' : 'text-[#4a4a6a]'}`}>
        Comparison across the last 6 months
      </p>
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }} barGap={4}>
          <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: textColor, fontSize: 11, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} />
          <YAxis
            tick={{ fill: textColor, fontSize: 11, fontFamily: 'DM Mono' }}
            axisLine={false} tickLine={false}
            tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`}
            width={50}
          />
          <Tooltip content={<CustomTooltip isDark={isDark} />} />
          <Legend content={<CustomLegend isDark={isDark} />} />
          <Bar dataKey="income" name="Income" fill="rgba(52,211,153,0.75)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expenses" name="Expenses" fill="rgba(248,113,113,0.75)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
