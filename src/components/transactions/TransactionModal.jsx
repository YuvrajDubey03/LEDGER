import { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';

const today = new Date().toISOString().split('T')[0];

const DEFAULT_FORM = {
  description: '', amount: '', category: 'Food',
  date: today, type: 'expense',
};

export default function TransactionModal({ open, onClose, editData }) {
  const { addTransaction, updateTransaction, theme } = useApp();
  const isDark = theme === 'dark';
  const [form, setForm] = useState(DEFAULT_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (open) {
      setForm(editData
        ? { description: editData.description, amount: String(editData.amount), category: editData.category, date: editData.date, type: editData.type }
        : DEFAULT_FORM
      );
      setErrors({});
    }
  }, [open, editData]);

  if (!open) return null;

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = 'Required';
    if (!form.amount || isNaN(form.amount) || +form.amount <= 0) e.amount = 'Enter a valid amount';
    if (!form.date) e.date = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    const payload = { ...form, amount: parseFloat(form.amount) };
    if (editData) updateTransaction(editData.id, payload);
    else addTransaction(payload);
    onClose();
  };

  const inputCls = (field) => `w-full px-3 py-2.5 rounded-lg border text-[13px] outline-none transition-all
    ${isDark
      ? `bg-[#18181d] text-[#e8e8f0] ${errors[field] ? 'border-[#f87171]' : 'border-[#2a2a35] focus:border-[#f0b429]'}`
      : `bg-gray-50 text-gray-800 ${errors[field] ? 'border-red-400' : 'border-[#e2e2ec] focus:border-amber-400'}`
    }`;

  const labelCls = `block text-[10px] tracking-[1.2px] uppercase font-mono mb-1.5 ${isDark ? 'text-[#5a5a72]' : 'text-[#8a8aaa]'}`;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={e => e.target === e.currentTarget && onClose()}
      >
        <div
          className={`w-full max-w-[440px] rounded-2xl border p-7 shadow-2xl
            ${isDark ? 'bg-[#111114] border-[#2a2a35]' : 'bg-white border-[#e2e2ec]'}
          `}
          style={{ animation: 'fadeUp 0.2s ease both' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-semibold text-[16px]">
              {editData ? 'Edit Transaction' : 'Add Transaction'}
            </h2>
            <button
              onClick={onClose}
              className={`w-7 h-7 flex items-center justify-center rounded-lg border text-[15px] transition-all
                ${isDark ? 'border-[#2a2a35] text-[#9090a8] hover:bg-[#18181d]' : 'border-[#e2e2ec] text-[#4a4a6a] hover:bg-gray-50'}
              `}
            >✕</button>
          </div>

          {/* Type Toggle */}
          <div className="mb-5">
            <span className={labelCls}>Type</span>
            <div className="grid grid-cols-2 gap-2">
              {['income', 'expense'].map(t => (
                <button
                  key={t}
                  onClick={() => set('type', t)}
                  className={`py-2.5 rounded-lg border text-[13px] font-medium transition-all capitalize
                    ${form.type === t
                      ? t === 'income'
                        ? 'bg-[rgba(52,211,153,0.12)] border-[#34d399] text-[#34d399]'
                        : 'bg-[rgba(248,113,113,0.12)] border-[#f87171] text-[#f87171]'
                      : isDark
                        ? 'border-[#2a2a35] text-[#9090a8] hover:border-[#353545]'
                        : 'border-[#e2e2ec] text-[#4a4a6a] hover:border-gray-300'
                    }
                  `}
                >
                  {t === 'income' ? '↑ Income' : '↓ Expense'}
                </button>
              ))}
            </div>
          </div>

          {/* Fields */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="col-span-2">
              <label className={labelCls}>Description</label>
              <input
                value={form.description}
                onChange={e => set('description', e.target.value)}
                placeholder="e.g. Netflix subscription"
                className={inputCls('description')}
              />
              {errors.description && <p className="text-[#f87171] text-[11px] mt-1">{errors.description}</p>}
            </div>
            <div>
              <label className={labelCls}>Amount (₹)</label>
              <input
                type="number" min="0" step="0.01"
                value={form.amount}
                onChange={e => set('amount', e.target.value)}
                placeholder="0.00"
                className={inputCls('amount')}
              />
              {errors.amount && <p className="text-[#f87171] text-[11px] mt-1">{errors.amount}</p>}
            </div>
            <div>
              <label className={labelCls}>Date</label>
              <input
                type="date"
                value={form.date}
                onChange={e => set('date', e.target.value)}
                className={inputCls('date')}
              />
            </div>
            <div className="col-span-2">
              <label className={labelCls}>Category</label>
              <select
                value={form.category}
                onChange={e => set('category', e.target.value)}
                className={inputCls('category')}
              >
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          {/* Footer */}
          <div className="flex gap-2 justify-end mt-6">
            <button
              onClick={onClose}
              className={`px-4 py-2 rounded-lg border text-[13px] font-medium transition-all
                ${isDark ? 'border-[#2a2a35] text-[#9090a8] hover:bg-[#18181d]' : 'border-[#e2e2ec] text-[#4a4a6a] hover:bg-gray-50'}
              `}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 rounded-lg bg-[#f0b429] text-[#0a0a0c] text-[13px] font-semibold hover:bg-[#fcd34d] transition-colors"
            >
              {editData ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
