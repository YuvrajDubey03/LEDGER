import { useMemo } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Area, AreaChart,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { getRunningBalance } from '../../data/mockData';

function CustomTooltip({ active, payload, label, isDark }) {
  if (!active || !payload?.length) return null;
  const val = payload[0]?.value;
  return (
    <div className={`px-3 py-2.5 rounded-lg border text-[12px] shadow-xl ${isDark ? 'bg-[#1f1f26] border-[#2a2a35] text-[#e8e8f0]' : 'bg-white border-[#e2e2ec] text-gray-800'}`}>
      <p className="font-mono text-[#9090a8] mb-0.5">{label}</p>
      <p className="font-display font-bold text-[15px]" style={{ color: '#f0b429' }}>
        ₹{Math.abs(val).toLocaleString('en-IN')}
      </p>
    </div>
  );
}

export default function BalanceChart() {
  const { transactions, theme } = useApp();
  const isDark = theme === 'dark';
  const data = useMemo(() => getRunningBalance(transactions), [transactions]);

  const gridColor = isDark ? '#2a2a35' : '#e2e2ec';
  const textColor = isDark ? '#5a5a72' : '#8a8aaa';

  return (
    <div className={`rounded-xl border p-5 transition-colors ${isDark ? 'bg-[#111114] border-[#2a2a35]' : 'bg-white border-[#e2e2ec]'}`}>
      <h3 className="font-display font-semibold text-[14px] mb-1">Balance Trend</h3>
      <p className={`text-[12px] mb-5 ${isDark ? 'text-[#9090a8]' : 'text-[#4a4a6a]'}`}>
        Running balance across 6 months
      </p>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f0b429" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#f0b429" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: textColor, fontSize: 11, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} />
          <YAxis
            tick={{ fill: textColor, fontSize: 11, fontFamily: 'DM Mono' }}
            axisLine={false} tickLine={false}
            tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`}
            width={52}
          />
          <Tooltip content={<CustomTooltip isDark={isDark} />} />
          <Area
            type="monotone" dataKey="balance"
            stroke="#f0b429" strokeWidth={2.5}
            fill="url(#balGrad)"
            dot={{ fill: '#f0b429', r: 4, strokeWidth: 0 }}
            activeDot={{ r: 6, fill: '#f0b429', strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
