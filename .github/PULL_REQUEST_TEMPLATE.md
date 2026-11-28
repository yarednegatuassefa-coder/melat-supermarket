## Intent and hypothesis
- Problem / affected user:
- Initial hypothesis:
- Why this matters:

## Scope and constraints
- Included:
- Explicitly excluded:
- Accounting, stock, tax, payment, privacy and compatibility constraints:

## Definition of done
- [ ] Observable behavior and acceptance criteria are stated.

## Decisions and assumptions
- Agent-selected defaults:
- Alternatives rejected:
- Human decisions required:

## Verification evidence
| Check / command | Result | What it proves | What it does not prove |
|---|---|---|---|
- [ ] Exact ETB arithmetic / rounding checked.
- [ ] Journal balance and stock ledger invariants checked.
- [ ] Split tender / pending versus settled payment behavior checked.
- [ ] Retry/idempotency and offline edge cases checked.
- [ ] Relevant E2E journey exercised or skip reason recorded.
- [ ] Fresh-context review used base-branch REVIEW.md.

## Residual risk and recovery
- Untested paths:
- Remaining uncertainty:
- Rollback / reconciliation:

## Owner comprehension check
1. Most consequential financial/stock invariant changed:
2. Failure case not covered:
3. First evidence to inspect after discrepancy:

## Human approvals
- [ ] Financial/operations/security/migration approval where applicable.
- [ ] Human merge approval.
- [ ] Separate production release approval.

A green check proves only the assertions that actually ran.


## Objective
What user or business problem does this change solve?

## Scope
- Included:
- Explicitly excluded:

## Acceptance criteria
- [ ] Observable behavior is specified.
- [ ] Tests cover success, validation failure and relevant edge cases.

## Risk review
- [ ] Money/accounting impact considered.
- [ ] Inventory/concurrency impact considered.
- [ ] Authorization/security impact considered.
- [ ] Database migration and recovery impact considered.
- [ ] No secrets or customer data added.

## Verification evidence
Commands/workflows run and exact results:

## Independent review
Findings and dispositions:

## Remaining gaps
What was not tested or is still unverified?

## Release
- [ ] PR only; not production approved.
- [ ] Human approval obtained for any consequential operational decision.
