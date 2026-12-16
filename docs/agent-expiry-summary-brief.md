# Melat inventory expiry aggregate tool — task brief

**Task ID:** MELAT-AGENT-EXPIRY-001
**Project:** Melat Supermarket
**Branch / base:** `feat/agent-expiry-summary` / `main`
**Risk:** Medium
**Data class:** Internal operational aggregate; synthetic fixtures only.

## Objective
Extend the existing owner/manager-only agent tool allowlist with a read-only aggregate summary of expired and soon-to-expire inventory batches. This gives a future inventory specialist a narrow signal without exposing batch-level, supplier or transaction records.

## Observable definition of done
- Existing `inventory.stock_summary` behavior remains unchanged.
- Add `inventory.expiry_summary` to the explicit discovery/invocation allowlist.
- Tool returns aggregate expired/expiring batch counts and total quantities only, with a fixed 30-day horizon.
- No batch IDs/codes, product IDs, supplier IDs, supplier/customer/employee details, acquisition costs, payment data or transaction rows are returned.
- Tool requires existing authenticated owner/manager middleware.
- Tests use a fake Pool and synthetic aggregate rows; no store database is used.
- The local-first production architecture and Vercel static-preview boundary remain unchanged.

## Constraints
- Use the existing local PostgreSQL pool, fixed parameter-free SQL and explicit aggregate output.
- Expired means expiry date earlier than local Addis Ababa local calendar date; expiring means CURRENT_DATE through the next 29 days.
- Include only active products and positive remaining batch quantities.
- Do not include money, acquisition cost, margin, WAC, supplier or batch-level details.
- No writes, external models, provider connections, telemetry, schedules or data exports.

## Out of scope
- Reorder recommendations, stock adjustments, purchasing, supplier contact, write-offs, refunds, payments, journal posting or tax decisions.
- Customer-level data, transaction-level data, batch-level records or external AI context.
- Database schema/migration changes, production database access, store deployment or OS configuration.

## Human approval boundary
An authorized manager/owner must physically inspect stock and batch records and approve any disposal, markdown, transfer, purchase or inventory adjustment. The summary is an alerting signal, not an action authorization.

## Rollback
Remove the expiry tool module, its allowlist entry, tests and documentation. No persisted state or schema change is introduced.


## Implementation report
- Added `server/src/agent/servers/inventory/expiry-summary.ts`.
- Extended `server/src/routes/agent-tools.ts` with a second explicit read-only tool and policy metadata.
- Added synthetic tests in `server/src/domain/agent-tools.test.ts`, included by the existing server test glob.
- No database migration, production database access, store deployment, model/provider, customer/transaction data export or write action.
- CI verification pending.


## Verification report
- **Latest verified commit:** \`766b6e80b4fea0a1438c5912497dddd03f43315a\`, PR #38.
- **CI:** all seven check runs passed: Melat CI, Windows package validation, Architecture Quality, Release Controls CI, Review governance, Trusted review policy/diff hygiene and whitespace/conflict checks.
- **Melat CI:** harness preflight, domain/PostgreSQL integration tests, API/client builds, Windows installer bundle assembly/upload passed.
- **Not verified:** no physical store inventory, local store machine, production database, stock adjustment, markdown/disposal, purchase or clinical/business owner acceptance.
- **Release status:** PR only, open and unmerged.
