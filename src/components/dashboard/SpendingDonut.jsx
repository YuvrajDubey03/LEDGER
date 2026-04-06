import { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useApp } from '../../context/AppContext';
import { getCategoryTotals, fmtMoney } from '../../data/mockData';

function CustomTooltip({ active, payload, isDark }) {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className={`px-3 py-2.5 rounded-lg border text-[12px] shadow-xl ${isDark ? 'bg-[#1f1f26] border-[#2a2a35] text-[#e8e8f0]' : 'bg-white border-[#e2e2ec] text-gray-800'}`}>
      <p className="font-mono mb-0.5" style={{ color: d.payload.color }}>{d.name}</p>
      <p className="font-display font-bold text-[15px]">{fmtMoney(d.value)}</p>
    </div>
  );
}

function CustomLegend({ payload, isDark }) {
  return (
    <div className="flex flex-wrap justify-center gap-x-3 gap-y-1.5 mt-3">
      {payload?.map(entry => (
        <div key={entry.value} className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full shrink-0" style={{ background: entry.color }} />
          <span className={`text-[11px] font-mono ${isDark ? 'text-[#9090a8]' : 'text-[#4a4a6a]'}`}>{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function SpendingDonut() {
  const { transactions, theme } = useApp();
  const isDark = theme === 'dark';

  const data = useMemo(() =>
    getCategoryTotals(transactions.filter(t => t.date.startsWith('2024-12'))),
    [transactions]
  );

  return (
    <div className={`rounded-xl border p-5 transition-colors ${isDark ? 'bg-[#111114] border-[#2a2a35]' : 'bg-white border-[#e2e2ec]'}`}>
      <h3 className="font-display font-semibold text-[14px] mb-1">Spending Breakdown</h3>
      <p className={`text-[12px] mb-3 ${isDark ? 'text-[#9090a8]' : 'text-[#4a4a6a]'}`}>
        By category — December 2024
      </p>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data} cx="50%" cy="44%"
            innerRadius={60} outerRadius={88}
            paddingAngle={2} dataKey="value"
          >
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} strokeWidth={0} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip isDark={isDark} />} />
          <Legend content={<CustomLegend isDark={isDark} />} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
