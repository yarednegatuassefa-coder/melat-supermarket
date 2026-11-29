# Melat Supermarket — Deployment and Recovery Strategy

**Status:** Proposed operational release policy. This document does not change the deployment architecture.

## Deployment model

The authoritative POS remains local-first: PostgreSQL and the API run on the dedicated store PC; cashier devices connect over the store LAN. Vercel is for a static interface preview only. Its API must remain non-production and must not connect to the store database. Do not create a second writable cloud ledger or route live cashier transactions through a public deployment.

A store-PC release is a controlled maintenance deployment, not a rolling or canary deployment. Use an immutable, versioned release package. Schedule the release when cashier operations can safely pause; preserve offline/store-LAN continuity.

## Pre-release controls

1. Human-reviewed PR; exact-SHA CI passes (lint, typecheck, tests, production build).
2. Run POS, split-tender, receipt, stock ledger, goods-received, supplier payment/return, cash session close/reconciliation and accounting regression tests.
3. Create a verified database backup and confirm the restore procedure before schema or application changes.
4. Test migrations on a restored copy or staging database first. Record the migration version and expected schema version.
5. Ensure the new application can tolerate the old schema during the compatibility window. Apply additive changes first; defer destructive cleanup to a later release.
6. Verify local admin access, LAN connectivity, disk space, PostgreSQL health, service startup, receipt printer and backup destination.
7. Record the current release package and a known-good rollback package.

## Release and rollback

- Stop new cashier sessions and close/reconcile open cash sessions before the maintenance window.
- Take the final backup and verify its integrity.
- Apply the reviewed migration in sequence; do not skip or manually edit migration history.
- Install the versioned application package and restart services.
- Verify API readiness, database connectivity, login/RBAC, one controlled test transaction, receipt output, stock ledger posting, cash drawer totals and accounting journal consistency.
- Reopen cashier operations only after the owner/manager accepts the checks.
- If the application fails before new transactions are accepted, restore the previous application package. If schema/data has changed, do not assume binary rollback is safe: use a compatible forward fix or the tested database restore procedure with an explicit business-owner decision.
- Preserve transaction and audit history. Never repair inventory, cash, or accounting by editing ledger rows directly.

## Strategy applicability

- **Immutable release:** required; version the app package and identify it by commit/version.
- **Recreate/maintenance:** acceptable only during the declared maintenance window.
- **Rolling, blue-green, canary, ring:** not applicable to the current single-store-PC topology unless the architecture is deliberately redesigned and validated.
- **Shadow:** only for read-only analytics on sanitized data; never duplicate POS writes, payments, stock movements or accounting postings.
- **Feature flags:** use only for reversible features, default off when financial correctness is uncertain.
- **GitOps/Kubernetes:** not justified for the current local-first single-store deployment.

## Operational checklist

- [ ] Exact-SHA CI and production build pass
- [ ] Backup created and restore procedure verified
- [ ] Migration tested against a restored database
- [ ] Open cashier sessions reconciled and maintenance window approved
- [ ] Release and rollback packages identified
- [ ] PostgreSQL, API, LAN, printer and disk checks pass
- [ ] Controlled POS, receipt, inventory, cash and journal checks pass
- [ ] Owner/manager signs off before reopening operations
- [ ] Backup retention and post-release monitoring confirmed

A successful Vercel preview is not evidence that the store POS is deployed or operational. No automatic production deployment or unattended ledger migration is authorized.
