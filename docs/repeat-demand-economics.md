# Melat Supermarket — Repeat-Demand & Unit-Economics Measurement Protocol

**Assessment date:** 7 December 2026  
**Status:** Measurement protocol prepared; store data not accessed; baseline not measured.  
**System boundary:** Local-first PostgreSQL on the store PC is authoritative. Vercel is a static preview only; Neon is not the live transaction database.

## 1. Critical finding: customer repeat purchase is not measurable in V1

The reviewed V1 schema has `sales`, `sale_lines`, `sale_payments`, inventory and accounting records, but no customer table and no customer identifier on `sales`. The V1 requirements explicitly exclude customer loyalty and customer credit/receivables.

Therefore:
- **Customer repeat purchase rate:** not measurable under the current schema.
- **Customer LTV / customer retention / customer CAC:** not measurable without a lawful, consented and reliable customer identity/attribution model.
- Do not invent customer identity by fingerprinting card references, phone numbers, cashier notes, receipt numbers or other indirect signals.
- Do not add a loyalty programme, customer table, customer tracking, or customer identifier in this measurement task. That would be a separate product/privacy decision and an explicit V1.1 scope change.

What can be measured safely today is **SKU-level repeat demand and product economics**: which products sell repeatedly, at what velocity, with what realized gross contribution, stockout exposure and replenishment requirements. This is not customer retention and must not be labelled as such.

## 2. Data access and operating constraints

- No store PC, local PostgreSQL instance, production sales records or Windows installation was accessed for this assessment.
- Never query the local store database from a cloud dashboard or expose PostgreSQL to the internet.
- Never treat the Vercel preview API as a data source; it is deliberately local-only and returns HTTP 503.
- The owner or authorized store manager should produce aggregate-only reports locally. Do not export receipt-level rows, customer information, staff credentials, payment references or supplier personal data to Home or external analytics.
- Use only posted/valid sales and verified tender settlement. Pending electronic payments are not settled cash.
- Exclude voided sales; account for posted refunds/returns using the original-sale linkage and approved accounting rules.
- Use exact numeric/decimal calculations. Never use binary floating point for ETB.
- Preserve WAC as financial COGS and FEFO as the physical batch-picking rule. Do not substitute one for the other.

## 3. Baseline window

Start with the latest **28 complete calendar days** in the store's local timezone. If the POS has not yet been accepted or does not contain a complete operating period, start a prospective four-week baseline after owner acceptance.

Record:
- Window start/end and timezone.
- Store database schema/migration version.
- Report generation timestamp and authorized operator.
- Whether all trading days and cash sessions are included.
- Treatment of voids, refunds, returns, discounts and tax.
- Whether electronic tenders were reconciled to independent bank/provider settlement.
- Any stockout days, closures, inventory adjustments or missing receipts.

A report with incomplete periods must be labelled incomplete, not annualized or silently extrapolated.

## 4. SKU-level repeat-demand metrics

| Metric | Definition | Why it matters |
|---|---|---|
| Units sold | Net units from posted sale lines less accepted returns | Actual product demand |
| Selling days | Number of distinct trading dates with net positive sales for a SKU | Repeat demand frequency |
| Active-week frequency | Number of weeks in the window with at least one net sale | Distinguishes one-off spike from recurring demand |
| Weekly unit velocity | Net units sold / eligible weeks in stock | Replenishment pace |
| Net sales excluding tax | Posted sales revenue after discounts/refunds, excluding tax collected for government | Commercial revenue |
| COGS | Posted cost of goods sold using sale-time WAC snapshots | Correct cost basis |
| Gross contribution | Net sales excluding tax − COGS | Product-level gross profit before other variable costs |
| Gross margin % | Gross contribution / net sales excluding tax | Product economics |
| Stockout days | Days the item was unavailable while demand existed | Lost-sales exposure |
| Inventory turnover | COGS / average inventory value over a defined period | Capital efficiency |
| Days of cover | Saleable stock / average daily unit demand | Reorder timing |
| Expiry/shrink/waste | Quantity and cost written off, by reason | Hidden margin leakage |
| Reorder lead time | Time from approved purchase order to goods receipt | Supplier reliability |
| Supplier fill rate | Quantity received / quantity ordered, on comparable lines | Supply reliability |

**Repeat-demand definition:** A SKU has observed repeat demand when it records net positive sales on at least two distinct trading days and in at least two separate weeks in the window. This is a descriptive rule for stock planning, not proof of repeat customers or statistically significant demand.

## 5. Economics and calculation controls

Use the posted financial ledger as the source of truth and reconcile product-level reporting to it.

- **Net sales excluding tax:** derive from posted revenue records after discounts and refunds, excluding tax liabilities. Do not infer tax treatment from a universal rate; use the effective-dated, accountant-approved configuration.
- **COGS:** derive from posted COGS records and sale-time `unit_wac_snapshot`; returns and reversals must reference original sales and use the correct accounting reversal.
- **Gross contribution:** net sales excluding tax minus COGS.
- **Gross margin %:** gross contribution divided by net sales excluding tax; report N/A when net sales are zero.
- **Inventory turnover:** COGS divided by average inventory value for the same period. State whether average inventory uses daily balances or opening/closing average.
- **Days of cover:** saleable on-hand quantity divided by average daily net units sold over eligible in-stock days. Flag zero/negative or intermittent demand instead of dividing by zero.
- **Reorder point:** expected demand during verified supplier lead time plus an explicitly approved safety-stock allowance. Do not create an automatic purchase order from this report.
- **Cash conversion:** measure supplier payment timing and sale collection timing from reconciled source records; do not assume a pending electronic tender is cash.

Do not call gross contribution "net profit". Store rent, labor, utilities, taxes, shrink, finance costs and other overheads may remain outside this SKU-level view.

## 6. Owner-ready weekly report

The authorized operator should provide only these aggregate fields:

| SKU | Product category | Units sold | Selling days | Active weeks | Net sales ex tax (ETB) | COGS (ETB) | Gross contribution (ETB) | Margin % | Stockout days | Waste/write-off cost (ETB) | Average stock value (ETB) | Supplier lead time (days) |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| | | | | | | | | | | | | |

If SKU-level values are commercially sensitive for a portfolio-wide view, retain them in Melat and send only category-level aggregates to Home. Home receives no supplier terms, purchase prices, individual transactions, employee details or customer data.

## 7. Repeat-demand decision rules

1. **Protect availability:** recurring demand plus stockout evidence may justify reviewing reorder parameters, not automatically buying stock.
2. **Protect contribution:** high unit velocity with negative or very low gross contribution is not automatically a winning SKU.
3. **Separate margin from cash:** a profitable SKU can still consume too much working capital if supplier terms and stock cover are poor.
4. **Account for expiry and shrink:** fast-moving items with high wastage may destroy value.
5. **Do not overfit:** 28 days may not capture seasonality, holidays, inflation shocks or supplier disruptions. Compare with prior periods only when data definitions match.
6. **No automatic purchasing:** the report recommends review; purchase orders remain subject to approved budgets, supplier checks and existing authorization controls.

## 8. If customer retention becomes a future requirement

A customer-level repeat-purchase measure requires a separate, owner-approved design:
- A clear purpose and lawful basis, with transparent notice.
- An opt-in mechanism where required and a simple withdrawal path.
- Minimum data collection and a retention/deletion schedule.
- Role-based access, audit trail and security review.
- No collection of payment card details or unnecessary personal information.
- A separate V1.1 requirements decision, migration review, accountant/owner approval and integration tests.
- No impact on cashier checkout speed or offline store operation.

Until that change is separately approved, do not capture customer identity for retention analytics.

## 9. Current measurement status and handoff

- **Customer repeat rate:** Not measurable by design in V1; no customer identifier exists in the reviewed sales schema.
- **SKU-level repeat demand:** Not measured; requires an owner-authorized aggregate report from the local store database.
- **SKU gross contribution:** Not measured; requires posted sales/COGS reconciliation and accountant-approved tax treatment.
- **Store readiness:** No live store database, cashier workflow or owner acceptance evidence was accessed in this task.
- **Next action:** After store deployment and owner acceptance, have the manager produce a 28-day aggregate SKU report locally and reconcile totals to posted journal entries.

**No migrations, schema changes, loyalty features, customer tracking, store database queries, financial postings, deployment or purchase commitments were made.**
