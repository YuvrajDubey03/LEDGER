import { useState, useEffect } from 'react';
import { useApp } from './context/AppContext';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import Dashboard from './components/dashboard/Dashboard';
import Transactions from './components/transactions/Transactions';
import Insights from './components/insights/Insights';
import Toast from './components/shared/Toast';
import TransactionModal from './components/transactions/TransactionModal';

function PageRenderer() {
  const { page } = useApp();
  switch (page) {
    case 'dashboard': return <Dashboard />;
    case 'transactions': return <Transactions />;
    case 'insights': return <Insights />;
    default: return <Dashboard />;
  }
}

export default function App() {
  const { theme, isAdmin } = useApp();
  const isDark = theme === 'dark';
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);

  // Apply theme class to <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.classList.toggle('light', !isDark);
    document.body.style.background = isDark ? '#0a0a0c' : '#f4f4f7';
    document.body.style.color = isDark ? '#e8e8f0' : '#0a0a18';
  }, [isDark]);

  return (
    <div className={`min-h-screen flex ${isDark ? 'bg-[#0a0a0c] text-[#e8e8f0]' : 'bg-[#f4f4f7] text-[#0a0a18]'}`}>
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-[99] bg-black/60 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar — fixed on desktop, drawer on mobile */}
      <div className={`
        fixed top-0 left-0 bottom-0 z-[100]
        transition-transform duration-300 ease-in-out
        md:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main area — offset by sidebar on md+ */}
      <div className="flex-1 flex flex-col min-h-screen md:ml-[220px]">
        <Topbar
          onMenuClick={() => setSidebarOpen(v => !v)}
          onAddTransaction={() => setAddModalOpen(true)}
        />
        <main className="flex-1 p-6 md:p-8">
          <PageRenderer />
        </main>
      </div>

      {/* Global add modal (from topbar) */}
      {isAdmin && (
        <TransactionModal
          open={addModalOpen}
          onClose={() => setAddModalOpen(false)}
          editData={null}
        />
      )}

      <Toast />
    </div>
  );
}
