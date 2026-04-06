import { createContext, useContext, useState, useCallback } from 'react';
import { generateTransactions } from '../data/mockData';

const AppContext = createContext(null);

const STORAGE_KEYS = { txns: 'ledger_txns', role: 'ledger_role', theme: 'ledger_theme' };

function loadFromStorage(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch { return fallback; }
}

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useState(() =>
    loadFromStorage(STORAGE_KEYS.txns, null) || generateTransactions()
  );
  const [role, setRoleState] = useState(() => localStorage.getItem(STORAGE_KEYS.role) || 'admin');
  const [theme, setThemeState] = useState(() => localStorage.getItem(STORAGE_KEYS.theme) || 'dark');
  const [page, setPage] = useState('dashboard');
  const [toast, setToast] = useState(null);

  const saveTransactions = useCallback((txns) => {
    setTransactions(txns);
    localStorage.setItem(STORAGE_KEYS.txns, JSON.stringify(txns));
  }, []);

  const setRole = useCallback((r) => {
    setRoleState(r);
    localStorage.setItem(STORAGE_KEYS.role, r);
  }, []);

  const setTheme = useCallback((t) => {
    setThemeState(t);
    localStorage.setItem(STORAGE_KEYS.theme, t);
  }, []);

  const addTransaction = useCallback((tx) => {
    const newTxns = [{ ...tx, id: `tx-${Date.now()}` }, ...transactions]
      .sort((a, b) => b.date.localeCompare(a.date));
    saveTransactions(newTxns);
    showToast('Transaction added successfully', 'success');
  }, [transactions, saveTransactions]);

  const updateTransaction = useCallback((id, data) => {
    const newTxns = transactions.map(t => t.id === id ? { ...t, ...data } : t);
    saveTransactions(newTxns);
    showToast('Transaction updated', 'success');
  }, [transactions, saveTransactions]);

  const deleteTransaction = useCallback((id) => {
    const newTxns = transactions.filter(t => t.id !== id);
    saveTransactions(newTxns);
    showToast('Transaction deleted', 'info');
  }, [transactions, saveTransactions]);

  const showToast = (message, type = 'info') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => setToast(null), 3000);
  };

  const isAdmin = role === 'admin';

  return (
    <AppContext.Provider value={{
      transactions, role, setRole, isAdmin,
      theme, setTheme,
      page, setPage,
      toast, showToast,
      addTransaction, updateTransaction, deleteTransaction,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
