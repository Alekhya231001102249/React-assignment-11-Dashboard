# Orderly — React Order Analytics Dashboard

Assignment 11: Dashboard Design / Charts / Tables

## Run locally

Requires Node.js 18+ (Node 20+ recommended).

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal (usually http://localhost:5173).

## Features

- Responsive Material UI dashboard with revenue, sales, orders and customers widgets.
- Recharts line chart with Revenue / Sales toggle and order status doughnut (pie) chart.
- Date range, category and status filters work together across every widget, chart and recent orders table.
- Completed, Processing, Pending and Cancelled statuses use consistent colors.
- Latest orders table with pagination, product/category, quantity, amount and customer information.
- Date presets, filter reset, empty states, invalid date range handling and CSV export.

## Data and metrics

The dashboard generates deterministic sample orders for the most recent 60 calendar days on startup. Default range: last 30 calendar days (inclusive). No API or database is needed. Revenue is the total amount of completed orders; sales is the quantity of items in completed orders. Orders includes all matching statuses, and customers counts distinct customer IDs among matching orders. Selecting Pending, Processing or Cancelled will therefore produce zero revenue and sales. The status chart shows matching order counts. All money values are in INR.

## Production build

```bash
npm run build
npm run preview
```

Deploy to Vercel using the Vite preset; build command `npm run build`, output directory `dist`. No environment variables are needed.

## Technologies

React, Vite, Material UI, Recharts, JavaScript, CSS.
