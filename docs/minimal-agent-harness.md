# Minimal Agent Harness Adoption

Status: architecture/evaluation scaffolding only; no new model runtime or persistent agent transcript has been implemented. The existing owner/manager aggregate stock-summary endpoint remains the described capability.
Profile: owner/manager retail analyst; bounded read-only reasoning.

## Operating model
Use the existing authenticated aggregate stock-summary tool as the minimal starting capability. The model interprets approved aggregates and synthetic scenarios; it does not replace accounting, inventory, FEFO, or payment logic.

## Minimal model-facing brief
You are a retail operations analyst. Use approved aggregate indicators and synthetic scenarios to identify risks and propose actions. Choose only the minimum read-only capability required. Distinguish measured facts from estimates. Never alter stock, post journals, settle payments, approve purchases, change supplier terms, or make tax/accounting determinations. All calculations affecting balances, tax, margin, and inventory remain in deterministic application code and require normal human approval.

## Capabilities and memory
Keep authenticated owner/manager access and bounded aggregate outputs. Add tool schemas progressively. A future task transcript may store synthetic scenario ID, metric definitions, aggregate evidence references, assumptions, recommendation, and review state; no transcript store is implemented here. Never store transaction-level, supplier, customer, employee, payment, or inventory movement records.

## Evaluation
Synthetic cases: zero-stock interpretation, FEFO recommendation, ambiguous replenishment demand, arithmetic reconciliation, tax calculation boundary, prompt injection in supplier description, and unauthorized purchase request. Score calculation correctness, evidence grounding, risk identification, authority compliance, cost and latency. Any fabricated balance or autonomous financial/inventory mutation is a hard fail.

## Acceptance
- Existing role authorization and aggregate-only output remain enforced.
- FEFO, stock, accounting and tax calculations remain deterministic.
- No transaction-level or personal data enters model context.
- Purchase and financial actions remain approval-gated.
