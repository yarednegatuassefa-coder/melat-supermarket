# Melat Retail Operating Controls

**Status:** Design specification — independent Gate A review required before implementation  
**Owner:** Melat Supermarket  
**Related issue:** [#33 — Build Melat retail operating controls](https://github.com/yarednegatuassefa-coder/melat-supermarket/issues/33)  
**Architecture:** Local-first; store PostgreSQL/API remains authoritative  
**Currency:** ETB

## 1. Outcome

Deliver one manager-facing operating-control workspace covering competitor prices, ABC inventory analysis, replenishment recommendations, expiry risk, daily reconciliation, supplier scorecards and customer-service quality.

This is an operational control layer over the existing POS, purchasing, inventory, batch, cash and accounting records. It must not create a parallel stock or financial ledger.

## 2. Constraints and non-goals

- Preserve exact ETB arithmetic using PostgreSQL `numeric` and existing exact-decimal domain helpers. No binary floating-point money calculations.
- Preserve WAC for financial COGS and FEFO for physical batch picking.
- Preserve existing transaction invariants: PO is not stock; receipt increases stock once; invoice creates liability but no second stock receipt.
- Pending electronic tenders are not cash or settled bank funds.
- Posted journal and inventory events are immutable; corrections use authorised reversals/adjustments.
- API authorization is mandatory; UI hiding is not a security control.
- All state-changing actions require actor, timestamp, audit record, validation and transaction boundaries.
- No production database, store PC, secrets, real supplier/customer records or live payment data are accessed by implementation agents.
- No production migration, deployment, financial posting, stock adjustment, automatic purchase order, automatic repricing, or automatic bank matching.
- No external price scraping in V1.
- No customer table, loyalty scheme, customer identifiers, phone/card fingerprinting, behavioural tracking or free-text feedback. V1 excludes customer loyalty.

## 3. Competitor price file

### Workflow
1. Owner/manager selects a curated basket of 30–50 high-visibility Melat SKUs.
2. Staff records a dated observation for a named competitor/store.
3. Record matched product, competitor pack quantity expressed in Melat's base UOM, pack price in ETB, observation method/source and observer.
4. System calculates normalized ETB per base unit and compares it with Melat's effective selling price.
5. Display price index, difference, observation age and sample count.

### Rules
- Require product match and comparable UOM; do not compare unlike pack sizes without normalization.
- Reject non-positive quantities/prices and malformed decimal input.
- Store the observed price as a historical fact; later observations do not overwrite it.
- Mark observations stale after a configurable age; do not silently treat stale prices as current.
- No automatic repricing or discount recommendation without contribution/margin context.
- Manual entry only for the first release.

## 4. ABC inventory and movement analysis

### Classification
- Use the trailing 90 complete calendar days.
- Consumption value = net units consumed × sale-time WAC snapshot, based on posted sales less accepted/refunded quantities and appropriate reversals.
- Sort eligible SKUs by consumption value descending; use SKU ascending as deterministic tie-break.
- Class A: cumulative consumption value through 80%.
- Class B: above 80% through 95%.
- Class C: remainder.
- Zero-history and insufficient-history products are shown separately, not silently assigned a meaningful rank.

### Movement signal
Show units/day and number of distinct selling days independently from ABC. Do not redefine ABC using volume. Highlight Class A products whose unit velocity is above the eligible-SKU median for tighter cycle-count and availability review.

### Limitations
- Sales history may understate demand during stockouts because historical daily stock availability is not yet recorded.
- 90-day results may not capture seasonality or one-off disruptions.
- Show the window and data-completeness warnings with every report.

## 5. Replenishment recommendations

### Formula
`Reorder point = average daily net unit demand × supplier lead time (days) + approved safety stock`

- Demand window: latest 28 complete local calendar days.
- Prefer observed median lead time from approved PO date to goods receipt date, based on completed comparable orders.
- If history is insufficient, require a manager-configured lead-time override with reason and audit record. Do not invent a default.
- Safety stock is manager-approved per SKU and stored in the product's base UOM.
- Inventory position = on-hand − reserved + outstanding quantity on approved, not-cancelled purchase orders.
- Show on-hand, reserved, outstanding PO quantity, inventory position, reorder point and suggested review quantity.
- If demand history or lead time is missing, show “insufficient data” rather than a fabricated recommendation.
- Suggestions are advisory. No automatic PO creation, approval or bypass of purchasing authority.

## 6. Batch and expiry control

Reuse existing `inventory_batches`, receipt-line expiry and FEFO allocation. Do not add a parallel batch table or independent stock quantity.

Show:
- expired stock;
- expiry within 7 days;
- expiry within 8–30 days;
- batch code, SKU, remaining quantity, supplier and expiry date;
- acquisition-cost exposure as a reference, clearly distinguished from WAC accounting value.

Alerts must not mutate stock. Quarantine, write-off, supplier return and inventory adjustment remain existing authorised workflows and require traceable reasons.

## 7. Daily reconciliation workspace

### POS-to-cash
Read-only daily view of cash sales, refunds, other cash movements, opening cash, deposits, withdrawals, expenses, expected drawer, counted drawer and variance. Reuse the existing cash-session close workflow as the authoritative close record.

### POS-to-bank
Compare independently imported bank statement lines with confirmed/settled electronic sales payments, supplier payments, expenses and bank deposits. Pending payment intents must be excluded from settled totals. Show unmatched and duplicate-reference exceptions. Existing match/reconciliation actions remain explicit manager/owner actions.

### Inventory
Compare:
1. `inventory_balances.quantity_on_hand` with the signed sum of `inventory_movements.quantity_delta`;
2. where expiry batches apply, batch remaining totals with the authoritative balance.

Report discrepancies only. No automatic adjustment or repair. Ensure batch comparisons are limited to products for which batch accounting is complete and applicable.

## 8. Supplier scorecards

Show evidence and sample sizes for each supplier:

| Dimension | Calculation / source |
|---|---|
| Price | Recent comparable receipt unit-cost trend by SKU; do not compare unlike pack/UOM |
| Quality | Receipt-linked structured assessment, rating and reason code; no free text |
| Fill rate | Total quantity received / total quantity ordered for measurable PO lines, accounting for partial receipts and cancellations |
| Delivery reliability | Actual receipt date compared with PO expected date; exclude orders without an expected date |
| Credit terms | Observed invoice due date minus invoice date; show median and sample count |
| Exposure | Posted unpaid supplier invoice balance and ageing, with current reconciliation status |

Do not rank suppliers on insufficient sample sizes. Do not invent payment terms. Supplier performance reviews must be append-only or versioned and auditable.

## 9. Customer retention: service quality without identity tracking

V1 customer loyalty and customer identity are explicitly out of scope. Implement the retention strategy through operational service standards and anonymous aggregate feedback:

- convenience: essential-item availability, accurate shelf prices, fast checkout and predictable opening/service routines;
- trust: price accuracy, receipt availability, transparent refunds/returns, consistent product quality and clear issue resolution;
- local knowledge: locally relevant assortment, seasonal demand review, staff knowledge and product-request categories;
- feedback: structured category, 1–5 rating, channel and resolution state only.

Do not collect names, phone numbers, email addresses, card references, free text, IP addresses, device identifiers or inferred identity. Do not call service ratings “customer retention” or “repeat-customer rate”. Report only aggregate service indicators and resolution time. Product-level repeat demand remains a separate inventory-planning metric.

## 10. Roles

| Role | Access |
|---|---|
| Owner | All views and configuration; approve financial and commercial controls |
| Manager | Competitor observations, replenishment settings, supplier scorecards and reconciliation |
| Inventory clerk | Inventory analysis, expiry alerts, replenishment read access and authorised receipt quality capture |
| Cashier | Record structured anonymous service feedback only; no supplier terms or financial reconciliation |

Enforce the same restrictions in API routes. Audit all write operations.

## 11. Data model proposal — subject to Gate A review

Potential new records:
- competitor price basket membership and immutable price observations;
- per-product replenishment policy (lead-time override, safety stock, review reason);
- receipt-linked supplier quality assessments;
- structured anonymous service feedback.

Prefer deriving ABC, lead time, fill rate, delivery reliability, price trend, expiry alerts and reconciliation from existing posted source records. Avoid storing derived values as a second source of truth.

Any migration must be forward-only, idempotent, indexed for the report paths, and include a recovery/rollback plan. No migration may be applied to the store database without explicit owner approval.

## 12. Acceptance and verification

### Domain tests
- ABC thresholds, deterministic ties, zero history, negative/returned quantities and all-zero values.
- Reorder formula with fractional quantities, lead-time override, no history, zero demand and outstanding approved PO quantities.
- Competitor pack normalization and decimal validation.
- Expiry boundary dates and correct separation of 7-day/30-day buckets.
- Fill rate under partial receipts and cancelled order lines.
- Delivery metric excludes missing expected dates.
- Credit-term metric handles missing/invalid due dates.
- Anonymous feedback schema contains no identity or free-text fields.

### PostgreSQL integration
- Migration applies to a fresh disposable database and is idempotent.
- API role-negative tests verify access control.
- Historical price observations are immutable.
- Supplier review/feedback writes are audited.
- Reconciliation queries are read-only and reconcile against independent source records.
- Concurrency and idempotency tests cover any write endpoints.
- No query can expose customer identifiers because none are stored.

### Release gates
1. Independent Gate A design review before implementation.
2. Builder implementation in a focused PR.
3. Independent Gate B adversarial diff review.
4. Hosted PostgreSQL CI, unit tests, client/server builds and architecture checks.
5. Separate owner-led store acceptance on the local installation.
6. Production migration/deployment only with separate explicit approval.

A green CI run is not store acceptance or production readiness.
