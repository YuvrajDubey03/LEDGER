import { useState, useMemo } from 'react';

export function useTransactionFilters(transactions) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [monthFilter, setMonthFilter] = useState('');
  const [sortField, setSortField] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleSort = (field) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('asc'); }
    setPage(0);
  };

  const filtered = useMemo(() => {
    let txns = [...transactions];
    if (search) txns = txns.filter(t =>
      t.description.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase())
    );
    if (typeFilter) txns = txns.filter(t => t.type === typeFilter);
    if (categoryFilter) txns = txns.filter(t => t.category === categoryFilter);
    if (monthFilter) txns = txns.filter(t => t.date.startsWith(monthFilter));

    txns.sort((a, b) => {
      let va = a[sortField], vb = b[sortField];
      if (sortField === 'amount') { va = +va; vb = +vb; }
      if (va < vb) return sortDir === 'asc' ? -1 : 1;
      if (va > vb) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return txns;
  }, [transactions, search, typeFilter, categoryFilter, monthFilter, sortField, sortDir]);

  const paginated = useMemo(() =>
    filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [filtered, page, rowsPerPage]
  );

  const clearFilters = () => {
    setSearch(''); setTypeFilter(''); setCategoryFilter(''); setMonthFilter('');
    setSortField('date'); setSortDir('desc'); setPage(0);
  };

  return {
    search, setSearch,
    typeFilter, setTypeFilter,
    categoryFilter, setCategoryFilter,
    monthFilter, setMonthFilter,
    sortField, sortDir, handleSort,
    page, setPage, rowsPerPage, setRowsPerPage,
    filtered, paginated,
    clearFilters,
  };
}
