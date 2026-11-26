// Router and wiring for the Alvarez budget site.
//
// Hash routes:
//   #/               Dashboard
//   #/transactions   Transactions (add, filter, delete)
//   #/budgets        Budgets (edit limits)
//   #/goals          Savings goals (add funds)
//   #/reports        Reports (charts)
//
// All state lives in data.js and is edited in place, so every page re-renders
// from the same numbers. window.__shotReady is false while a page renders
// and true once it is on screen, so a screenshot script knows when to shoot.

import { BUDGETS, CATEGORIES, GOALS, TRANSACTIONS } from './data.js';
import { money } from './format.js';
import { budgetsPage, dashboardPage, goalsPage, notFoundPage, reportsPage, transactionsPage } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.nav a')];

let nextId = 100;

function currentRoute() {
  const hash = location.hash || '#/';
  if (hash === '#/' || hash === '#') return 'dashboard';
  if (hash.startsWith('#/transactions')) return 'transactions';
  if (hash.startsWith('#/budgets')) return 'budgets';
  if (hash.startsWith('#/goals')) return 'goals';
  if (hash.startsWith('#/reports')) return 'reports';
  return 'missing';
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  const pages = {
    dashboard: dashboardPage,
    transactions: transactionsPage,
    budgets: budgetsPage,
    goals: goalsPage,
    reports: reportsPage,
    missing: notFoundPage,
  };
  app.innerHTML = pages[route]();
  navLinks.forEach((a) => {
    const active = a.dataset.route === route;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.title = {
    dashboard: 'Alvarez Household Budget — November 2026',
    transactions: 'Transactions — Alvarez Household Budget',
    budgets: 'Budgets — Alvarez Household Budget',
    goals: 'Savings Goals — Alvarez Household Budget',
    reports: 'Reports — Alvarez Household Budget',
    missing: 'Not found — Alvarez Household Budget',
  }[route];
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function transactionTotals() {
  const spent = TRANSACTIONS.filter((t) => t.category !== 'savings').reduce((s, t) => s + t.amount, 0);
  const saved = TRANSACTIONS.filter((t) => t.category === 'savings').reduce((s, t) => s + t.amount, 0);
  return { spent, saved, all: spent + saved };
}

function applyFilters() {
  const cat = document.getElementById('filter-category');
  const search = document.getElementById('filter-search');
  const body = document.getElementById('tx-body');
  if (!cat || !search || !body) return;
  const wanted = cat.value;
  const needle = search.value.trim().toLowerCase();
  const rows = [...body.querySelectorAll('tr')];
  let shown = 0;
  let shownTotal = 0;
  rows.forEach((row) => {
    const rowCat = row.querySelector('.tag').textContent.trim();
    const wantedLabel = wanted === 'all' ? null : CATEGORIES.find((c) => c.id === wanted).label;
    const text = row.textContent.toLowerCase();
    const ok = (wantedLabel === null || rowCat === wantedLabel) && (needle === '' || text.includes(needle));
    row.style.display = ok ? '' : 'none';
    if (ok) {
      shown += 1;
      shownTotal += Number(row.querySelectorAll('td')[3].textContent.replace(/[$,]/g, ''));
    }
  });
  document.getElementById('tx-count').textContent = `${shown} shown`;
  document.getElementById('tx-shown-total').textContent = money(shownTotal);
}

// One delegated click handler for every button on the site.
app.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const action = button.dataset.action;
  if (action === 'delete-transaction') {
    const index = TRANSACTIONS.findIndex((t) => t.id === button.dataset.id);
    if (index !== -1) TRANSACTIONS.splice(index, 1);
    render();
  }
  if (action === 'save-budget') {
    const input = app.querySelector(`input[data-budget-for="${button.dataset.id}"]`);
    const value = Number(input.value);
    if (Number.isFinite(value) && value >= 0) {
      BUDGETS[button.dataset.id] = value;
      render();
    }
  }
});

// One delegated submit handler for the add-transaction and add-funds forms.
app.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  if (form.id === 'add-form') {
    const data = new FormData(form);
    const amount = Number(data.get('amount'));
    if (!Number.isFinite(amount) || amount <= 0) return;
    TRANSACTIONS.push({
      id: `u${nextId++}`,
      date: String(data.get('date') || '2026-11-27'),
      description: String(data.get('description')).trim(),
      category: String(data.get('category')),
      amount,
    });
    render();
    const note = document.getElementById('add-note');
    if (note) note.textContent = `Added ${money(amount)} — ${String(data.get('description')).trim()}. Totals updated.`;
    return;
  }
  if (form.classList.contains('add-funds')) {
    const goal = GOALS.find((g) => g.id === form.dataset.goal);
    const amount = Number(new FormData(form).get('amount'));
    if (!goal || !Number.isFinite(amount) || amount <= 0) return;
    goal.saved += amount;
    TRANSACTIONS.push({
      id: `u${nextId++}`,
      date: '2026-11-27',
      description: `Transfer to ${goal.name.toLowerCase()}`,
      category: 'savings',
      amount,
    });
    render();
    const note = document.querySelector(`[data-note-for="${goal.id}"]`);
    if (note) note.textContent = `${money(amount)} added to ${goal.name}. New total ${money(goal.saved)} of ${money(goal.target)}.`;
  }
});

// Filters re-run on every keystroke and on category change.
app.addEventListener('input', (event) => {
  if (event.target.id === 'filter-search') applyFilters();
});
app.addEventListener('change', (event) => {
  if (event.target.id === 'filter-category') applyFilters();
  if (event.target.id === 'clear-filters') {
    document.getElementById('filter-category').value = 'all';
    document.getElementById('filter-search').value = '';
    applyFilters();
  }
});

window.addEventListener('hashchange', render);
render();
