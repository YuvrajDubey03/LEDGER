import SummaryCards from './SummaryCards';
import BalanceChart from './BalanceChart';
import SpendingDonut from './SpendingDonut';
import MonthlyBarChart from './MonthlyBarChart';

export default function Dashboard() {
  return (
    <div className="animate-fadeUp">
      <SummaryCards />

      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-4 mb-4">
        <BalanceChart />
        <SpendingDonut />
      </div>

      <MonthlyBarChart />
    </div>
  );
}
