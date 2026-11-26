// Page HTML, built from the data. Views only render; all clicks, submits
// and edits are wired up by main.js after a page is put on screen.

import {
  BUDGETS, CATEGORIES, GOALS, HOUSEHOLD, INCOME, MONTHLY_TREND,
  TRANSACTIONS, moneyLeft, savingsRate, spentByCategory, totalIncome,
  totalSaved, totalSpent,
} from './data.js';
import { categoryDonut, progressBar, trendChart } from './charts.js';
import { escapeHtml, money, percent, prettyDate } from './format.js';

function categoryLabel(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.label : id;
}

function categoryColor(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.color : '#666';
}

function sortedTransactions() {
  return [...TRANSACTIONS].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

function transactionRow(t) {
  return `<tr>
    <td>${prettyDate(t.date)}</td>
    <td>${escapeHtml(t.description)}</td>
    <td><span class="tag" style="--tag:${categoryColor(t.category)}">${categoryLabel(t.category)}</span></td>
    <td class="num">${money(t.amount)}</td>
    <td><button class="mini-btn" data-action="delete-transaction" data-id="${t.id}">Delete</button></td>
  </tr>`;
}

function budgetRows() {
  return CATEGORIES.map((c) => {
    const spent = spentByCategory(c.id);
    const limit = BUDGETS[c.id];
    const frac = limit > 0 ? spent / limit : 0;
    const left = limit - spent;
    const status = frac > 1 ? 'over' : frac >= 0.85 ? 'close' : 'ok';
    const statusText = frac > 1 ? `${money(-left)} over budget` : `${money(left)} left`;
    return `<div class="budget-row">
      <div class="budget-head">
        <strong>${c.label}</strong>
        <span class="budget-nums">${money(spent)} of ${money(limit)}</span>
      </div>
      ${progressBar(frac, c.color)}
      <div class="budget-foot">
        <span class="status ${status}">${statusText} · ${percent(frac)}</span>
        <label class="budget-edit">Monthly limit $
          <input type="number" min="0" step="1" value="${limit}" data-budget-for="${c.id}" aria-label="Monthly budget for ${c.label}">
          <button class="mini-btn" data-action="save-budget" data-id="${c.id}">Save</button>
        </label>
      </div>
    </div>`;
  }).join('');
}

export function dashboardPage() {
  const income = totalIncome();
  const spent = totalSpent();
  const saved = totalSaved();
  const left = moneyLeft();
  const recent = sortedTransactions().slice(0, 5);
  const bars = CATEGORIES.filter((c) => c.id !== 'savings').map((c) => {
    const used = spentByCategory(c.id);
    const frac = BUDGETS[c.id] > 0 ? used / BUDGETS[c.id] : 0;
    return `<div class="mini-budget"><span>${c.label}</span>${progressBar(frac, c.color)}<span class="num">${money(used)} / ${money(BUDGETS[c.id])}</span></div>`;
  }).join('');
  return `
  <section class="hero">
    <div>
      <h1>${escapeHtml(HOUSEHOLD.name)} — ${escapeHtml(HOUSEHOLD.month)}</h1>
      <p>${escapeHtml(HOUSEHOLD.members)}. ${escapeHtml(HOUSEHOLD.note)}</p>
    </div>
    <p class="hero-cta"><a class="btn" href="#/transactions">Add a transaction</a></p>
  </section>
  <section class="cards">
    <div class="card"><span class="card-label">Income</span><strong class="card-big">${money(income)}</strong><span class="card-sub">3 sources this month</span></div>
    <div class="card"><span class="card-label">Spent</span><strong class="card-big">${money(spent)}</strong><span class="card-sub">29 purchases, Nov 1–27</span></div>
    <div class="card"><span class="card-label">Moved to savings</span><strong class="card-big">${money(saved)}</strong><span class="card-sub">Savings rate ${percent(savingsRate())} of income</span></div>
    <div class="card highlight"><span class="card-label">Left for the month</span><strong class="card-big">${money(left)}</strong><span class="card-sub">Income minus spending and savings</span></div>
  </section>
  <div class="two-col">
    <section class="panel">
      <h2>Budgets at a glance</h2>
      ${bars}
      <p><a href="#/budgets">See all budgets &rarr;</a></p>
    </section>
    <section class="panel">
      <h2>Recent transactions</h2>
      <div class="table-scroll">
      <table class="tx-table">
        <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>
        <tbody>${recent.map((t) => `<tr><td>${prettyDate(t.date)}</td><td>${escapeHtml(t.description)}</td><td><span class="tag" style="--tag:${categoryColor(t.category)}">${categoryLabel(t.category)}</span></td><td class="num">${money(t.amount)}</td></tr>`).join('')}</tbody>
      </table>
      </div>
      <p><a href="#/transactions">See all ${TRANSACTIONS.length} transactions &rarr;</a></p>
    </section>
  </div>`;
}

export function transactionsPage() {
  const options = CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('');
  const rows = sortedTransactions().map(transactionRow).join('');
  return `
  <h1>Transactions</h1>
  <p>Every dollar in and out for November 2026. Add one below and the totals update at once; filter by category or search text to find a purchase.</p>
  <section class="panel">
    <h2>Add a transaction</h2>
    <form id="add-form" class="add-form">
      <label>Date <input type="date" name="date" value="2026-11-27" required></label>
      <label>Description <input type="text" name="description" placeholder="e.g. Green Valley Market" maxlength="60" required></label>
      <label>Category <select name="category">${options}</select></label>
      <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <button class="btn" type="submit">Add transaction</button>
    </form>
    <p id="add-note" class="note" aria-live="polite"></p>
  </section>
  <section class="panel">
    <h2>All transactions <span class="count" id="tx-count">${TRANSACTIONS.length} shown</span></h2>
    <div class="filters">
      <label>Category
        <select id="filter-category">
          <option value="all">All categories</option>
          ${options}
        </select>
      </label>
      <label>Search
        <input type="search" id="filter-search" placeholder="Search description…">
      </label>
      <button class="mini-btn" id="clear-filters" type="button">Clear filters</button>
    </div>
    <div class="table-scroll">
    <table class="tx-table">
      <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody id="tx-body">${rows}</tbody>
    </table>
    </div>
    <p class="totals-line">Showing <strong id="tx-shown-total">${money(totalSpent() + totalSaved())}</strong> of <strong>${money(totalSpent() + totalSaved())}</strong> in transactions · Spending ${money(totalSpent())} · Savings ${money(totalSaved())}</p>
  </section>`;
}

export function budgetsPage() {
  const totalBudget = CATEGORIES.reduce((s, c) => s + BUDGETS[c.id], 0);
  const totalUsed = CATEGORIES.reduce((s, c) => s + spentByCategory(c.id), 0);
  return `
  <h1>Budgets</h1>
  <p>Monthly limits for November 2026. Edit any limit and press Save — the bar, the remaining amount and the month total update right away.</p>
  <section class="cards">
    <div class="card"><span class="card-label">Total budgeted</span><strong class="card-big">${money(totalBudget)}</strong><span class="card-sub">Across ${CATEGORIES.length} categories</span></div>
    <div class="card"><span class="card-label">Total used</span><strong class="card-big">${money(totalUsed)}</strong><span class="card-sub">${percent(totalUsed / totalBudget)} of the month's budgets</span></div>
    <div class="card highlight"><span class="card-label">Budget left overall</span><strong class="card-big">${money(totalBudget - totalUsed)}</strong><span class="card-sub">Housing and Utilities are over their limits</span></div>
  </section>
  <section class="panel"><h2>Per-category budgets</h2>${budgetRows()}</section>
  <p class="note">Tip: Housing went over by the $38 renter's insurance bill, and Utilities by $19.39 — both are one-off charges, not everyday overspending.</p>`;
}

export function goalsPage() {
  const cards = GOALS.map((g) => {
    const frac = g.saved / g.target;
    return `<article class="goal-card">
      <h2>${escapeHtml(g.name)}</h2>
      <p>${escapeHtml(g.note)}</p>
      <p class="goal-nums"><strong>${money(g.saved)}</strong> saved of ${money(g.target)} · ${percent(frac)}</p>
      ${progressBar(frac, '#4a7a3f')}
      <form class="add-funds" data-goal="${g.id}">
        <label>Add funds ($) <input type="number" name="amount" min="1" step="1" placeholder="50" required></label>
        <button class="btn" type="submit">Add funds</button>
      </form>
      <p class="note" data-note-for="${g.id}" aria-live="polite"></p>
    </article>`;
  }).join('');
  const totalGoalSaved = GOALS.reduce((s, g) => s + g.saved, 0);
  const totalGoalTarget = GOALS.reduce((s, g) => s + g.target, 0);
  return `
  <h1>Savings goals</h1>
  <p>${money(totalGoalSaved)} saved toward ${money(totalGoalTarget)} across ${GOALS.length} goals. Add funds to any goal and its bar moves at once — the money is recorded as a Savings transaction for November.</p>
  <div class="goal-grid">${cards}</div>`;
}

export function reportsPage() {
  const spendParts = CATEGORIES.filter((c) => c.id !== 'savings')
    .map((c) => ({ label: c.label, amount: spentByCategory(c.id), color: c.color }))
    .sort((a, b) => b.amount - a.amount);
  const legend = spendParts.map((p) => `<li><span class="swatch" style="background:${p.color}"></span>${p.label}<span class="num">${money(p.amount)} · ${percent(p.amount / totalSpent())}</span></li>`).join('');
  const incomeRows = INCOME.map((r) => `<li>${escapeHtml(r.source)}<span class="num">${money(r.amount)}</span></li>`).join('');
  const biggest = spendParts[0];
  return `
  <h1>Reports</h1>
  <p>How November compares with the last six months, and where the money went. Both charts are drawn from the same transactions as the other pages.</p>
  <div class="two-col">
    <section class="panel">
      <h2>Income vs spending — Jun to Nov 2026</h2>
      ${trendChart(MONTHLY_TREND)}
      <p class="legend-line"><span class="swatch" style="background:#0f4c4c"></span>Income <span class="swatch" style="background:#c25e3a"></span>Spending</p>
      <p>November spending of ${money(totalSpent())} sits just under the six-month average of ${money(MONTHLY_TREND.reduce((s, m) => s + m.spent, 0) / MONTHLY_TREND.length)}. Income held steady at ${money(totalIncome())} a month.</p>
    </section>
    <section class="panel">
      <h2>Where November's money went</h2>
      <div class="donut-wrap">${categoryDonut(spendParts)}</div>
      <ul class="legend-list">${legend}</ul>
      <p>${biggest.label} is the biggest slice at ${money(biggest.amount)} — just over half of all spending, as it should be for rent.</p>
    </section>
  </div>
  <section class="panel">
    <h2>Income breakdown — November 2026</h2>
    <ul class="legend-list">${incomeRows}</ul>
    <p>Total income ${money(totalIncome())}. Savings of ${money(totalSaved())} is a ${percent(savingsRate())} savings rate; ${money(moneyLeft())} is still unspent after savings.</p>
  </section>`;
}

export function notFoundPage() {
  return `<h1>Page not found</h1>
  <p>There is no page at this address. <a href="#/">Back to the dashboard</a>.</p>`;
}
