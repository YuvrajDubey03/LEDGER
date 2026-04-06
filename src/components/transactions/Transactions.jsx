import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useTransactionFilters } from '../../hooks/useTransactionFilters';
import FiltersBar from './FiltersBar';
import TransactionTable from './TransactionTable';
import TransactionModal from './TransactionModal';

export default function Transactions() {
  const { transactions, isAdmin, theme } = useApp();
  const isDark = theme === 'dark';
  const filters = useTransactionFilters(transactions);
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  const handleEdit = (tx) => {
    setEditData(tx);
    setModalOpen(true);
  };

  const handleAdd = () => {
    setEditData(null);
    setModalOpen(true);
  };

  // Expose edit handler to table
  filters.onEdit = handleEdit;

  return (
    <div style={{ animation: 'fadeUp 0.3s ease both' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="font-display font-semibold text-[18px]">Transactions</h2>
          <p className={`text-[12px] mt-0.5 ${isDark ? 'text-[#9090a8]' : 'text-[#4a4a6a]'}`}>
            {filters.filtered.length} transaction{filters.filtered.length !== 1 ? 's' : ''} found
          </p>
        </div>
        {isAdmin && (
          <button
            onClick={handleAdd}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#f0b429] text-[#0a0a0c] text-[13px] font-semibold hover:bg-[#fcd34d] transition-colors"
          >
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M8 2v12M2 8h12" />
            </svg>
            Add Transaction
          </button>
        )}
      </div>

      <FiltersBar filters={filters} onClear={filters.clearFilters} />
      <TransactionTable filters={filters} />

      <TransactionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        editData={editData}
      />
    </div>
  );
}
