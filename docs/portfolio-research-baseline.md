# Initial Research Constraint and Baseline Protocol

**Status:** Architecture inspected; store operating baseline not measured. No store PC or production records were accessed.

## Architecture observed
- React / TypeScript / Vite client and Node.js / TypeScript modular-monolith API.
- PostgreSQL on the dedicated store PC is the authoritative transaction ledger.
- Store devices connect over the LAN through a controlled HTTPS proxy.
- Vercel is a static preview only; its API deliberately returns HTTP 503. Neon is not the live transaction database.
- Inventory uses WAC for financial COGS and FEFO for physical batch selection. Money and stock events require transactional consistency and auditable corrections.

## First constraint hypothesis
A reliable store-accepted aggregate baseline for SKU demand, stock availability and realized product contribution is missing. The first question is whether the local POS has a complete, reconciled trading period suitable for measurement—not whether a cloud dashboard can report it.

Customer repeat purchase, retention, LTV and CAC are not measurable in V1: the reviewed schema has no customer table or customer identifier on sales. Do not infer identities from receipts, payment references or phone numbers.

## Baseline experiment
**Experiment:** Establish a 28-complete-day local SKU operating baseline after owner acceptance of the POS.

**Primary metrics:** net units sold by SKU, selling days, active-week frequency, weekly unit velocity, net sales excluding tax, sale-time WAC COGS, gross contribution, stockout days, expiry/shrinkage and supplier fill rate.

Include only posted/valid sales; account for approved refunds and returns; reconcile electronic tenders to independent settlement evidence; use exact decimal ETB arithmetic. Label incomplete trading periods as incomplete.

**Baseline status:** Not measured. The measurement protocol records that no store PC, local PostgreSQL instance or production sales data was accessed.

## Research/evaluation loop
Run deterministic domain and disposable-PostgreSQL tests on synthetic fixtures. Obtain owner-authorized aggregate reports locally; never export receipt-level rows, customer data, payment references or supplier-confidential records. AI explores replenishment and SKU-economics hypotheses using approved aggregates only. Deterministic calculations validate WAC, FEFO, ledger balance, stock movements and reconciliation. Owner/manager reviews purchase and stock decisions.

## First next action
Confirm store acceptance and have an authorized operator produce the local aggregate report. Do not connect the store database to cloud analytics or create customer tracking as part of this experiment.

## Guardrails
Keep local PostgreSQL authoritative. Preserve offline operation, role-based access, audit trails, exact ETB arithmetic and human posting authority.
