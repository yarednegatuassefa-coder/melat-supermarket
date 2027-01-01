# Melat Supermarket Verification Baseline

**Baseline date:** 2027-01-01  
**Status:** Initial documentation baseline; timings and current pass rates are not measured.  
**Authority:** Melat AGENTS.md, V1 business rules, PostgreSQL schema/migrations and store acceptance plan are controlling.

Shared method: [Portfolio Agent Verification Loop](https://github.com/yarednegatuassefa-coder/home/blob/agent-verification-loop-2027/standards/agent-verification-loop.md), proposed in Home PR #73 and not yet merged.

## Critical invariants

| Priority | Workflow | Required invariant | Evidence |
|---|---|---|---|
| P0 | Monetary arithmetic | ETB uses exact decimal/minor-unit representations, never binary floating point | Property/boundary tests with independent oracle |
| P0 | Journal posting | Every posted journal balances; posting is atomic and idempotent | PostgreSQL integration, rollback and replay tests |
| P0 | Stock ledger | Inventory movements and authoritative projection update atomically and reconcile | Database integration and ledger conservation properties |
| P0 | Goods receipt | Purchase orders do not change stock; receipt changes stock once; supplier invoice does not receive stock again | Procurement integration |
| P0 | Payment/split tender | Sale completes only after full payment confirmation; split allocations equal sale total; pending tenders are not settled cash | State-transition, replay and reconciliation tests |
| P1 | Refunds | Refunds reference original sale, cannot exceed refundable amount and reverse correct tax/revenue/cost | Property and PostgreSQL integration |
| P1 | Cash drawer | Expected cash = opening + receipts − refunds − expenses − withdrawals − deposits | Independent arithmetic/property tests |
| P1 | Batch/expiry | WAC values stock; FEFO governs physical picking where expiry applies | Database integration and generated batch scenarios |
| P1 | Tax | Tax treatment remains configurable and accountant-confirmed | Configuration and approval tests |

## Existing verification surface

The package metadata declares npm run harness:check, npm test (server workspace; configured test DB required), npm run build (server and client), and npm run architecture:check. The repository instructions identify GitHub Actions Melat CI as the hosted PostgreSQL test/build and Windows bundle-validation workflow. Store acceptance evidence remains separate from CI.

These declarations are not evidence that the current commit passed. No commands were run in this documentation-only change.

## Test strategy

Use disposable PostgreSQL fixtures for financial, inventory, auth and permission behavior. Mocks alone do not establish constraints, transaction isolation, RLS or rollback behavior.

Test exact ETB arithmetic at zero, invalid/negative and large values, fractional quantities, tax/rounding boundaries and repeated calculations. Assert stock conservation: opening + receipts + accepted returns − sales − waste/adjustments = closing, traceable to source movements. Assert split tender allocations equal payable total and pending CBE/Telebirr/card tenders never enter settled cash.

Replay sale, receipt, refund and journal requests to prove idempotency. Test concurrent duplicate operations and partial failure/rollback. Preserve WAC cost snapshots and FEFO behavior across receipts, sales, returns and expiry boundaries. Every discovered defect becomes a minimal regression fixture; generated counterexamples must be replayable.

## QA, store acceptance and performance

Use synthetic stores, staff roles, products, batches, tenders and transactions in isolated environments. Never connect a QA agent to the store PC, live PostgreSQL, real CBE/Telebirr accounts or customer records. Store-machine installation, LAN operation, printer/scanner behavior, backup/restore and cashier acceptance require separate physical/store evidence.

Measure cold/warm harness, server tests, client/server builds, architecture check and GitHub Actions. Preserve test DB isolation when parallelizing; use separate disposable databases for workers. Do not parallelize tests sharing mutable database/schema state.

## Required PR evidence and initial status

Report exact commit, invariant IDs, PostgreSQL fixture/version, commands/exit codes, concurrency/replay cases, property generators/counterexamples, CI run, skipped checks, independent review and remaining store acceptance steps. Green CI does not prove store deployment, settlement, hardware, backup restore or accountant acceptance.

- Commands: declared, not run for this documentation-only PR.
- PostgreSQL/CI timings and flake rate: not measured here.
- Property coverage: not audited.
- Store hardware acceptance: not exercised.
- Model checking: consider only after sale, tender, stock and journal state machines are explicit.
- Human approval remains mandatory for tax policy, accounting, production database changes, store acceptance, merge and deployment.
