import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, TableSortLabel,
  TablePagination, Paper,
} from '@mui/material';
import { useApp } from '../../context/AppContext';
import { CAT_COLORS, fmtMoney, fmtDate } from '../../data/mockData';

function EmptyState({ isDark }) {
  return (
    <div className="py-16 text-center">
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2"
        className={`mx-auto mb-3 opacity-30 ${isDark ? 'text-[#9090a8]' : 'text-gray-400'}`}>
        <circle cx="24" cy="24" r="18" />
        <path d="M17 30s3-5 7-5 7 5 7 5" />
        <circle cx="18" cy="20" r="2" fill="currentColor" stroke="none" />
        <circle cx="30" cy="20" r="2" fill="currentColor" stroke="none" />
      </svg>
      <p className={`text-[14px] ${isDark ? 'text-[#5a5a72]' : 'text-gray-400'}`}>
        No transactions match your filters.
      </p>
    </div>
  );
}

export default function TransactionTable({ filters }) {
  const { isAdmin, deleteTransaction, theme } = useApp();
  const isDark = theme === 'dark';

  const { filtered, paginated, sortField, sortDir, handleSort, page, setPage, rowsPerPage, setRowsPerPage } = filters;

  const cellSx = {
    borderColor: isDark ? '#2a2a35' : '#e2e2ec',
    color: isDark ? '#e8e8f0' : '#1a1a2e',
    fontFamily: 'DM Sans, sans-serif',
    fontSize: '13px',
    padding: '11px 16px',
  };

  const headSx = {
    ...cellSx,
    background: isDark ? '#18181d' : '#f9f9fc',
    color: isDark ? '#9090a8' : '#4a4a6a',
    fontSize: '11px',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    fontFamily: 'DM Mono, monospace',
  };

  const cols = [
    { id: 'date', label: 'Date' },
    { id: 'description', label: 'Description' },
    { id: 'category', label: 'Category' },
    { id: 'type', label: 'Type' },
    { id: 'amount', label: 'Amount' },
  ];

  return (
    <div className={`rounded-xl border overflow-hidden ${isDark ? 'border-[#2a2a35]' : 'border-[#e2e2ec]'}`}>
      <TableContainer component={Paper} elevation={0} sx={{ background: 'transparent', borderRadius: 0 }}>
        <Table>
          <TableHead>
            <TableRow>
              {cols.map(col => (
                <TableCell key={col.id} sx={headSx} sortDirection={sortField === col.id ? sortDir : false}>
                  <TableSortLabel
                    active={sortField === col.id}
                    direction={sortField === col.id ? sortDir : 'asc'}
                    onClick={() => handleSort(col.id)}
                    sx={{
                      color: 'inherit !important',
                      '&.Mui-active': { color: '#f0b429 !important' },
                      '& .MuiTableSortLabel-icon': { color: '#f0b429 !important' },
                    }}
                  >
                    {col.label}
                  </TableSortLabel>
                </TableCell>
              ))}
              {isAdmin && <TableCell sx={headSx}>Actions</TableCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            {paginated.length === 0 ? (
              <TableRow>
                <TableCell colSpan={isAdmin ? 6 : 5} sx={{ border: 'none', background: 'transparent' }}>
                  <EmptyState isDark={isDark} />
                </TableCell>
              </TableRow>
            ) : (
              paginated.map((tx, i) => (
                <TableRow
                  key={tx.id}
                  sx={{
                    '&:hover td': { background: isDark ? '#18181d' : '#f9f9fc' },
                    transition: 'background 0.12s',
                    animation: `fadeUp 0.3s ease ${i * 30}ms both`,
                  }}
                >
                  <TableCell sx={{ ...cellSx, fontFamily: 'DM Mono, monospace', fontSize: '12px', color: isDark ? '#9090a8' : '#4a4a6a' }}>
                    {fmtDate(tx.date)}
                  </TableCell>
                  <TableCell sx={cellSx}>{tx.description}</TableCell>
                  <TableCell sx={cellSx}>
                    <span
                      className="px-2.5 py-1 rounded-full text-[11px] font-mono"
                      style={{
                        background: `${CAT_COLORS[tx.category]}18`,
                        color: CAT_COLORS[tx.category] || '#9ca3af',
                      }}
                    >
                      {tx.category}
                    </span>
                  </TableCell>
                  <TableCell sx={cellSx}>
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-mono
                      ${tx.type === 'income'
                        ? 'bg-[rgba(52,211,153,0.12)] text-[#34d399]'
                        : 'bg-[rgba(248,113,113,0.12)] text-[#f87171]'
                      }`}>
                      {tx.type === 'income' ? '↑ Income' : '↓ Expense'}
                    </span>
                  </TableCell>
                  <TableCell sx={{
                    ...cellSx,
                    fontFamily: 'DM Mono, monospace',
                    fontWeight: 500,
                    color: tx.type === 'income' ? '#34d399' : '#f87171',
                  }}>
                    {tx.type === 'income' ? '+' : '−'}{fmtMoney(tx.amount)}
                  </TableCell>
                  {isAdmin && (
                    <TableCell sx={cellSx}>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => filters.onEdit(tx)}
                          className={`px-2.5 py-1 rounded-md border text-[11px] font-mono transition-all
                            ${isDark ? 'border-[#2a2a35] text-[#9090a8] hover:bg-[#1f1f26] hover:text-[#e8e8f0]' : 'border-[#e2e2ec] text-[#4a4a6a] hover:bg-gray-50'}
                          `}
                        >
                          ✏ Edit
                        </button>
                        <button
                          onClick={() => deleteTransaction(tx.id)}
                          className="px-2.5 py-1 rounded-md border text-[11px] font-mono transition-all border-transparent text-[#9090a8] hover:border-[#f87171] hover:bg-[rgba(248,113,113,0.08)] hover:text-[#f87171]"
                        >
                          ✕
                        </button>
                      </div>
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filtered.length}
        page={page}
        onPageChange={(_, p) => setPage(p)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={e => { setRowsPerPage(parseInt(e.target.value)); setPage(0); }}
        rowsPerPageOptions={[5, 10, 25, 50]}
        sx={{
          borderTop: `1px solid ${isDark ? '#2a2a35' : '#e2e2ec'}`,
          color: isDark ? '#9090a8' : '#4a4a6a',
          fontFamily: 'DM Mono, monospace',
          fontSize: '12px',
          '& .MuiTablePagination-select': { color: isDark ? '#9090a8' : '#4a4a6a' },
          '& .MuiSvgIcon-root': { color: isDark ? '#9090a8' : '#4a4a6a' },
          '& .MuiIconButton-root': { color: isDark ? '#9090a8' : '#4a4a6a' },
          '& .MuiIconButton-root.Mui-disabled': { color: isDark ? '#2a2a35' : '#d0d0de' },
        }}
      />
    </div>
  );
}
