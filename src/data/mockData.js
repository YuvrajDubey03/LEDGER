// ─── CONSTANTS ───────────────────────────────────────────
export const CATEGORIES = [
  'Food', 'Transport', 'Entertainment', 'Shopping',
  'Utilities', 'Healthcare', 'Salary', 'Freelance', 'Investment', 'Other'
];

export const CAT_COLORS = {
  Food: '#f0b429',
  Transport: '#60a5fa',
  Entertainment: '#a78bfa',
  Shopping: '#f87171',
  Utilities: '#34d399',
  Healthcare: '#fb923c',
  Salary: '#34d399',
  Freelance: '#22d3ee',
  Investment: '#818cf8',
  Other: '#9ca3af',
};

export const MONTHS = [
  { key: '2024-07', label: 'Jul 2024' },
  { key: '2024-08', label: 'Aug 2024' },
  { key: '2024-09', label: 'Sep 2024' },
  { key: '2024-10', label: 'Oct 2024' },
  { key: '2024-11', label: 'Nov 2024' },
  { key: '2024-12', label: 'Dec 2024' },
];

// ─── DATA GENERATORS ────────────────────────────────────
const DESCRIPTIONS = {
  Food: ['Swiggy Order', 'Zomato Delivery', 'Grocery Store', 'Café Coffee Day', 'Dominos Pizza', 'Big Basket', 'DMart'],
  Transport: ['Uber Ride', 'Ola Cab', 'Metro Card Recharge', 'Petrol Pump', 'Rapido', 'IndiGo Flight'],
  Entertainment: ['Netflix', 'Spotify Premium', 'BookMyShow Tickets', 'Amazon Prime', 'YouTube Premium', 'Steam Games'],
  Shopping: ['Amazon Order', 'Myntra Purchase', 'Flipkart', 'Reliance Digital', 'H&M', 'IKEA'],
  Utilities: ['Electricity Bill', 'Water Bill', 'Internet Bill', 'Gas Bill', 'Mobile Recharge', 'DTH Recharge'],
  Healthcare: ['Apollo Pharmacy', 'Practo Consult', 'Gym Membership', 'Lab Tests', 'Dentist Visit'],
  Salary: ['Monthly Salary', 'Salary Credit'],
  Freelance: ['Client Payment', 'Freelance Project', 'Consulting Fee', 'Design Project'],
  Investment: ['Mutual Fund SIP', 'Stock Purchase', 'Fixed Deposit', 'Gold ETF'],
  Other: ['ATM Withdrawal', 'Bank Charges', 'Gift Purchase', 'Donation', 'Books'],
};

function randDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}
function fmt(d) { return d.toISOString().split('T')[0]; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function rand(lo, hi) { return Math.round(lo + Math.random() * (hi - lo)); }

export function generateTransactions() {
  const txns = [];
  const start = new Date(2024, 6, 1);
  const end = new Date(2024, 11, 31);

  // Monthly salary
  for (let m = 7; m <= 12; m++) {
    txns.push({
      id: `sal-${m}`, date: fmt(new Date(2024, m - 1, 1)),
      description: 'Monthly Salary', category: 'Salary', type: 'income', amount: 85000,
    });
  }

  // Freelance (alternate months)
  [8, 10, 12].forEach(m => {
    txns.push({
      id: `fl-${m}`, date: fmt(new Date(2024, m - 1, 15)),
      description: pick(DESCRIPTIONS.Freelance), category: 'Freelance', type: 'income', amount: rand(8000, 22000),
    });
  });

  // Investment income
  txns.push({ id: 'inv-inc-1', date: '2024-11-05', description: 'Dividend Received', category: 'Investment', type: 'income', amount: 4200 });

  // Expenses
  const expCats = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Utilities', 'Healthcare', 'Other'];
  const amtRanges = {
    Food: [150, 2200], Transport: [50, 900], Entertainment: [99, 1800],
    Shopping: [300, 6000], Utilities: [400, 3500], Healthcare: [200, 3500], Other: [100, 1200],
  };

  for (let i = 0; i < 90; i++) {
    const cat = pick(expCats);
    const [lo, hi] = amtRanges[cat];
    const d = randDate(start, end);
    txns.push({
      id: `tx-${i}`, date: fmt(d),
      description: pick(DESCRIPTIONS[cat]), category: cat, type: 'expense', amount: rand(lo, hi),
    });
  }

  // SIP every other month
  [7, 9, 11].forEach(m => {
    txns.push({ id: `sip-${m}`, date: fmt(new Date(2024, m - 1, 10)), description: 'Mutual Fund SIP', category: 'Investment', type: 'expense', amount: 5000 });
  });

  return txns.sort((a, b) => b.date.localeCompare(a.date));
}

// ─── FORMATTERS ─────────────────────────────────────────
export function fmtMoney(n) {
  return '₹' + Math.abs(n).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

export function fmtDate(s) {
  const d = new Date(s + 'T00:00:00');
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

// ─── DERIVED DATA ────────────────────────────────────────
export function getMonthlyData(transactions) {
  return MONTHS.map(({ key, label }) => {
    const inc = transactions.filter(t => t.type === 'income' && t.date.startsWith(key)).reduce((s, t) => s + t.amount, 0);
    const exp = transactions.filter(t => t.type === 'expense' && t.date.startsWith(key)).reduce((s, t) => s + t.amount, 0);
    return { month: label.split(' ')[0], income: inc, expenses: exp, net: inc - exp };
  });
}

export function getRunningBalance(transactions) {
  let bal = 0;
  return MONTHS.map(({ key, label }) => {
    const inc = transactions.filter(t => t.type === 'income' && t.date.startsWith(key)).reduce((s, t) => s + t.amount, 0);
    const exp = transactions.filter(t => t.type === 'expense' && t.date.startsWith(key)).reduce((s, t) => s + t.amount, 0);
    bal += inc - exp;
    return { month: label.split(' ')[0], balance: bal };
  });
}

export function getCategoryTotals(transactions, type = 'expense') {
  const totals = {};
  transactions.filter(t => t.type === type).forEach(t => {
    totals[t.category] = (totals[t.category] || 0) + t.amount;
  });
  return Object.entries(totals).sort((a, b) => b[1] - a[1]).map(([name, value]) => ({ name, value, color: CAT_COLORS[name] || '#9ca3af' }));
}
