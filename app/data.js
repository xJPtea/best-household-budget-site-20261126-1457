// The Alvarez household's November 2026 budget data.
//
// Every figure on the site is derived from these tables, so the totals the
// pages show always equal the sum of the rows behind them. Amounts are in
// US dollars. Spending categories exclude Savings: money moved to a savings
// goal is a transfer, not spending, and the savings rate is measured
// against income.

export const HOUSEHOLD = {
  name: 'The Alvarez household',
  month: 'November 2026',
  members: 'Mara & Luis Alvarez, and June (age 7)',
  note: 'One month of real-looking figures for a family of three. All totals on this site are computed from the transactions below.',
};

export const INCOME = [
  { source: 'Salary — Mara (school nurse)', amount: 2600 },
  { source: 'Salary — Luis (bus driver)', amount: 1900 },
  { source: 'Freelance design — Mara', amount: 350 },
];

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#0f4c4c' },
  { id: 'groceries', label: 'Groceries', color: '#2e7d5b' },
  { id: 'transport', label: 'Transport', color: '#3f6fb5' },
  { id: 'utilities', label: 'Utilities', color: '#8a6d2b' },
  { id: 'dining', label: 'Dining Out', color: '#c25e3a' },
  { id: 'entertainment', label: 'Entertainment', color: '#7a5aa6' },
  { id: 'health', label: 'Health', color: '#b0486e' },
  { id: 'savings', label: 'Savings', color: '#4a7a3f' },
];

// Monthly budget limits per category. Edited in the Budgets page; the bars
// and remaining amounts everywhere update from these numbers.
export const BUDGETS = {
  housing: 1450,
  groceries: 620,
  transport: 310,
  utilities: 240,
  dining: 220,
  entertainment: 150,
  health: 180,
  savings: 600,
};

export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', target: 5000, saved: 3200, note: 'Six months of rent, for a rainy stretch.' },
  { id: 'vacation', name: 'Oregon coast trip', target: 1200, saved: 850, note: 'Three nights by the sea next summer.' },
  { id: 'bike', name: 'New bike for Luis', target: 450, saved: 210, note: 'A commuter bike to replace the old one.' },
];

// November spending and transfers, newest last in the file; the site sorts
// them newest first. Category totals for the month:
// Housing $1,488.00 · Groceries $426.55 · Transport $237.35 ·
// Utilities $259.39 · Dining Out $186.85 · Entertainment $130.49 ·
// Health $109.35 · Savings $600.00. Spending (without savings) is $2,837.98.
export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', description: 'Rent payment', category: 'housing', amount: 1450 },
  { id: 't02', date: '2026-11-01', description: 'Transfer to emergency fund', category: 'savings', amount: 400 },
  { id: 't03', date: '2026-11-02', description: 'Green Valley Market', category: 'groceries', amount: 86.4 },
  { id: 't04', date: '2026-11-03', description: 'Metro monthly pass', category: 'transport', amount: 96 },
  { id: 't05', date: '2026-11-04', description: 'Taco truck lunch', category: 'dining', amount: 18.75 },
  { id: 't06', date: '2026-11-05', description: 'Electric — City Power', category: 'utilities', amount: 87.3 },
  { id: 't07', date: '2026-11-06', description: 'Green Valley Market', category: 'groceries', amount: 74.15 },
  { id: 't08', date: '2026-11-06', description: 'Movie night', category: 'entertainment', amount: 28 },
  { id: 't09', date: '2026-11-07', description: 'Internet — Northlink', category: 'utilities', amount: 59.99 },
  { id: 't10', date: '2026-11-08', description: 'Gas — Shell on 5th', category: 'transport', amount: 41.2 },
  { id: 't11', date: '2026-11-09', description: 'Pizza night', category: 'dining', amount: 32.4 },
  { id: 't12', date: '2026-11-10', description: 'Corner Butcher & Deli', category: 'groceries', amount: 42.8 },
  { id: 't13', date: '2026-11-10', description: 'Pharmacy', category: 'health', amount: 24.35 },
  { id: 't14', date: '2026-11-12', description: 'Water — City Water', category: 'utilities', amount: 44.1 },
  { id: 't15', date: '2026-11-13', description: 'Streaming — StreamCo', category: 'entertainment', amount: 15.99 },
  { id: 't16', date: '2026-11-14', description: 'Green Valley Market', category: 'groceries', amount: 91.25 },
  { id: 't17', date: '2026-11-15', description: 'Gas — Shell on 5th', category: 'transport', amount: 38.75 },
  { id: 't18', date: '2026-11-15', description: 'Transfer to vacation fund', category: 'savings', amount: 200 },
  { id: 't19', date: '2026-11-16', description: 'Sushi with friends', category: 'dining', amount: 54.2 },
  { id: 't20', date: '2026-11-17', description: 'Board game café', category: 'entertainment', amount: 22.5 },
  { id: 't21', date: '2026-11-18', description: "Renter's insurance", category: 'housing', amount: 38 },
  { id: 't22', date: '2026-11-19', description: 'Farm Stand Saturday', category: 'groceries', amount: 28.6 },
  { id: 't23', date: '2026-11-19', description: 'Dentist checkup', category: 'health', amount: 85 },
  { id: 't24', date: '2026-11-20', description: 'Mobile — two lines', category: 'utilities', amount: 68 },
  { id: 't25', date: '2026-11-21', description: 'Rideshare to airport', category: 'transport', amount: 24.5 },
  { id: 't26', date: '2026-11-22', description: 'Coffee & pastries', category: 'dining', amount: 12.6 },
  { id: 't27', date: '2026-11-23', description: 'Green Valley Market', category: 'groceries', amount: 67.9 },
  { id: 't28', date: '2026-11-24', description: 'Family dinner — Olive Grove', category: 'dining', amount: 68.9 },
  { id: 't29', date: '2026-11-25', description: 'Gas — Shell on 5th', category: 'transport', amount: 36.9 },
  { id: 't30', date: '2026-11-26', description: 'Corner Butcher & Deli', category: 'groceries', amount: 35.45 },
  { id: 't31', date: '2026-11-27', description: 'Concert tickets (2)', category: 'entertainment', amount: 64 },
];

// Six months of income vs spending (spending excludes savings transfers),
// for the trend chart on the Reports page.
export const MONTHLY_TREND = [
  { month: 'Jun', income: 4850, spent: 2910 },
  { month: 'Jul', income: 4850, spent: 2745 },
  { month: 'Aug', income: 4950, spent: 3020 },
  { month: 'Sep', income: 4850, spent: 2680 },
  { month: 'Oct', income: 4850, spent: 2955 },
  { month: 'Nov', income: 4850, spent: 2837.98 },
];

// --- Derived totals: the site never hard-codes a total it can compute. ---

export function totalIncome() {
  return INCOME.reduce((sum, row) => sum + row.amount, 0);
}

export function spentByCategory(categoryId) {
  return TRANSACTIONS.filter((t) => t.category === categoryId)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function totalSpent() {
  return TRANSACTIONS.filter((t) => t.category !== 'savings')
    .reduce((sum, t) => sum + t.amount, 0);
}

export function totalSaved() {
  return spentByCategory('savings');
}

export function moneyLeft() {
  return totalIncome() - totalSpent() - totalSaved();
}

export function savingsRate() {
  return totalSaved() / totalIncome();
}
