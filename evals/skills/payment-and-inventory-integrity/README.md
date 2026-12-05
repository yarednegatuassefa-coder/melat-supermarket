# Melat payment and inventory integrity evaluation

Status: seeded, not executed. Ten synthetic cases: five development and five held-out. No real supplier, employee, customer, payment, inventory or transaction data is included.

Use only synthetic fixtures and a disposable PostgreSQL test database. Read AGENTS.md, REVIEW.md and docs/workflow-governance.md. No production ledger writes, stock mutations, payment settlement, refunds or migrations. Grade with grader.md; keep cases 006–010 immutable. Critical money, inventory, authorization or audit-integrity failures block promotion.