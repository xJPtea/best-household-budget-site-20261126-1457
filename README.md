# Alvarez Household Budget

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/xJPtea/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/xJPtea/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

A complete, original household budget site that runs offline in a desktop browser and on a phone from static files. Built for the [best-household-budget-site bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457) on make.fun.

## The site

The Alvarez household — Mara, Luis and June — keeping their November 2026 budget in one place. Every figure is computed live from the same 31 transactions, so the totals on every page always agree.

- **Dashboard** — the month at a glance: income $4,850, spending $2,837.98, $600 moved to savings, $1,412.02 left. Budget bars and the five most recent transactions.
- **Transactions** — the full table of 31 transactions. The add form really adds a row and updates the totals; the category dropdown and search box really filter; Delete removes a row.
- **Budgets** — a monthly limit per category with a progress bar and amount left. Housing and Utilities are over their limits (a one-off insurance bill and a high water bill). Edit any limit and press Save to see the bar move.
- **Goals** — three savings goals (emergency fund, Oregon coast trip, a new bike) with progress bars and a working Add funds control that records a Savings transaction.
- **Reports** — a six-month income-vs-spending bar chart and a category breakdown donut, both drawn by the site's own JavaScript as inline SVG. No chart library, no network.

## How to run it

No build step. Serve `app/` with any static server, or use the tiny one included:

```sh
node serve.ts
# open http://localhost:8080
```

Or open `app/index.html` directly in a browser (serving it is recommended so the ES modules load the same way everywhere).

## Files

- `app/index.html` — the page shell and navigation
- `app/style.css` — the whole look, including the phone layout
- `app/data.js` — the household, income, budgets, goals and transactions
- `app/views.js` — the HTML for each of the five pages
- `app/charts.js` — the SVG trend chart, donut chart and progress bars
- `app/format.js` — money, percent and date formatting
- `app/main.js` — the hash router and all the controls (add, filter, delete, edit, add funds)
- `main.ts` — the entry point that copies `app/` and `screenshots/` to the output directory and writes `dossier.json`
- `screenshots/` — four real renders of the site running

## Offline

Every file the site loads sits under `app/`. No external fonts, images, libraries or network requests.
