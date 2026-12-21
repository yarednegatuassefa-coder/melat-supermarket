# Security baseline — Melat Supermarket

This repository adopts the portfolio [Security & Resilience Standard](https://github.com/yarednegatuassefa-coder/home/blob/main/standards/portfolio-security-resilience.md), alongside the authoritative requirements and business invariants in `AGENTS.md`, `docs/business-rules.md` and `docs/architecture.md`.

## Assets and trust boundaries
Cash, sales, refunds, tenders, supplier invoices, stock movements, batch/expiry data, cost layers, journals, user credentials and audit records are high-impact assets. Preserve store-local data authority and separate test from production data.

## Critical controls
- Enforce role and permission checks server-side for every sale, refund, stock adjustment, receipt, supplier invoice, cash movement and journal action.
- Money calculations use exact decimal/minor-unit representations; posted journals balance; inventory movements and projections update atomically.
- Payment-provider pending states are not settled cash. Reconcile confirmed tenders and make posting idempotent.
- Require traceable human authorization for refunds, write-offs, stock adjustments, cash withdrawals, bank deposits and financial posting.
- Use synthetic fixtures for tests; do not expose customer/supplier records or credentials in logs, prompts or external model calls.
- Protect local database files and backups; separate operators' access and backup credentials. Test restoration.
- Offline synchronization must detect duplicate submissions and conflicting updates without silently overwriting authoritative financial or stock records.

## Release and recovery
Run PostgreSQL integration tests for auth/permissions, money, posting, stock atomicity, refunds and idempotency. Block release on broken ledger or stock invariants. Never run production migrations or destructive commands without explicit human approval.

## Status
Adoption is in progress. A policy declaration is not evidence of implementation; record verified controls and residual risks in the project security register.