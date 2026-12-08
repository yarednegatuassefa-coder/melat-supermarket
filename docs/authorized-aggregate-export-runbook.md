# Melat — Authorized Aggregate Export Runbook

**Data architecture:** Local-first. The authoritative PostgreSQL database runs on the store PC. Vercel is a static preview and must not be used as a reporting source.

## Authorization and operator
The owner or an explicitly authorized store manager must run the report on the store PC. This repository change does not access the local database, create credentials, or authorize remote access. Use an existing SELECT-only reporting role where available. If none exists, the database administrator must provision one locally with access limited to the required reporting tables.

## Reporting period
For a report prepared on 8 December 2026, use 10 November–7 December 2026 inclusive (28 complete local calendar days, Africa/Addis_Ababa). If generated later, change the dates to the latest 28 complete days and record the extraction timestamp.

## Run
1. Confirm the store is operating on the accepted production database and record the applied schema migration version.
2. On the store PC, open the approved PostgreSQL client and connect locally to database `melat`. Never expose port 5432 to the internet or connect the cloud dashboard to the local ledger.
3. Open `database/reports/weekly_aggregate_sales.sql`, verify the date variables, and execute the complete script in a read-only session.
4. Save the result sets separately inside the restricted Melat finance workspace. Keep SKU-level output private to Melat.
5. Use the category-level roll-up and category inventory query in the SQL report to produce a portfolio-safe export containing category totals only: units sold, active selling days/weeks, net sales excluding tax, WAC COGS, pre-refund gross contribution, posted refunds (store-level), current inventory value and reconciliation exceptions.
6. Do not export sale numbers, receipt numbers, UUIDs, cashier IDs, supplier names, supplier payment references, bank account details, free text or customer information.
7. Compare tender method/status totals to independent bank/provider settlement statements. Compare cash-session variances to signed cash close sheets. Confirm journal totals and refund postings with the accountant.
8. Owner/manager signs the report and records exceptions before sending the category-level aggregate to the portfolio dashboard.

## Interpretation limits
- The SKU report is pre-refund because V1 refunds are sale-level and do not allocate the returned amount to individual sale lines.
- Customer repeat purchase, customer LTV, customer CAC and customer retention are not measurable in V1; no customer identifier exists in the sales schema.
- POS status `settled` is not proof that a bank/provider statement reconciles.
- The current inventory query is a point-in-time snapshot, not historical stock cover.
- Gross contribution is not net profit; overheads, shrink, expiry, payroll, rent, utilities, tax and financing may remain outside it.
- Do not initiate purchase orders from this report. It is an evidence pack, not purchasing authorization.

## Sign-off
- Store owner / authorized operator:
- Role and authorization:
- Report date/time:
- Window:
- Schema migration version:
- All trading days included:
- Posted sales reconciled to journal:
- Electronic tender matched to statements:
- Cash sessions reviewed:
- Refunds and reversals reviewed:
- Inventory adjustments / write-offs reviewed:
- Tax configuration approved by accountant:
- Exceptions and corrective actions:
- Approved by owner:
