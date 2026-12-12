# دفتري — Daftari

Arabic-first invoicing & small-business accounting for Jordanian shops, freelancers and service businesses. Fully client-side: open it and it works — data persists in the browser's localStorage, no account, no server.

## Features
- **Dashboard** — revenue this month, outstanding invoices, expenses, net profit, 6-month revenue-vs-expenses chart (inline SVG), top clients, recent invoices, overdue badge in nav.
- **Invoices** — create/edit with line items (qty × price JOD), discount %, Jordan VAT 16% toggle, auto totals, sequential numbering (INV-YYYY-NNN), statuses draft/sent/paid with **overdue computed automatically** from due date, mark-paid, send, delete, search + status filters, print/PDF via a dedicated print stylesheet.
- **Clients** — CRUD cards with outstanding balance, lifetime paid total, invoice count, per-client invoice history.
- **Expenses** — CRUD with 8 categories, month picker, monthly total, by-category breakdown bars.
- **Reports** — monthly P&L (6 months), top clients, VAT summary (collected vs on sent-unpaid), average invoice, collection rate.
- **Data** — realistic seeded Jordanian demo data (7 clients, 20 invoices, 18 expenses, dates relative to today so it always looks alive), export/import JSON backup, reset-demo button.
- **UX** — Arabic RTL default + English toggle, dark premium theme (emerald/gold), IBM Plex Sans Arabic + Space Grotesk numerals, responsive (sidebar → top nav on mobile).

## Run
Static site, zero build: serve the folder with any static host (Vercel/Netlify/GitHub Pages) or locally:
`python3 -m http.server 8000` then open http://localhost:8000

## Data model (localStorage `daftari_v1`)
```json
{ "clients":  [{ "id","name","phone","email","city","notes" }],
  "invoices": [{ "id","number","clientId","issueDate","dueDate","status":"draft|sent|paid",
                 "items":[{"desc","qty","price"}], "discount": %, "vat": bool, "paidDate" }],
  "expenses": [{ "id","date","category","desc","amount" }],
  "seq": nextInvoiceNumber,
  "settings": { "business","owner","phone","email","city" } }
```
Overdue is derived, never stored: `status=sent && dueDate < today`.

## Roadmap to multi-user backend
1. Swap localStorage for Supabase (Postgres + Auth + RLS per business) — data model maps 1:1 to tables.
2. Shareable invoice links + WhatsApp send, online payment (CliQ / card gateway), recurring invoices.
3. Multi-currency, inventory items, team roles, tax-report export for Jordanian VAT filing.
