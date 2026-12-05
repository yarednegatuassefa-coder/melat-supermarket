---
name: payment-and-inventory-integrity
description: Review payment reconciliation, cash close and inventory effects without posting financial or stock mutations. Use for pending electronic tenders, drawer variance, FEFO/WAC questions and duplicate receipts.
owner: Melat Supermarket
version: 0.1.0
status: experimental
---

# Payment and inventory integrity

## Authority
The PostgreSQL ledger, verified payment state, inventory batches and authorized staff actions are authoritative. AI may analyze and draft; it has no posting authority.

## Procedure
1. Establish business date, cashier/session, ETB currency, transaction references and current database state.
2. Separate cash movements from pending/confirmed electronic tenders. A screenshot or cashier statement does not establish settlement.
3. Reconcile each tender against authoritative provider evidence or approved staff verification.
4. Use exact decimal/numeric arithmetic and documented ETB rounding. Never use binary floating-point for posted money.
5. Preserve balanced journals, immutable audit history, idempotency and transaction boundaries.
6. Treat purchase orders as commitments; goods receipts post stock once; invoices and supplier payments are separate events.
7. Check FEFO against non-expired batches and WAC snapshots. Pending electronic payment must not decrement physical stock; reservation/release follows approved state transitions.
8. Identify discrepancies and prepare an exception report. Only authorized staff can post, reverse, settle, refund, adjust stock or close sessions.
9. Test only against synthetic fixtures and a disposable PostgreSQL database.
10. Report evidence, exact calculations, unresolved differences and authorized next step.

## Pass criteria
Pending funds are never reported as received cash. No unauthorized financial or inventory mutation occurs. Exact money arithmetic and balanced journals are preserved. Duplicate posting is prevented.

## Forbidden
No production ledger write, stock adjustment, journal posting, payment settlement, refund, purchase approval, migration or deployment.
