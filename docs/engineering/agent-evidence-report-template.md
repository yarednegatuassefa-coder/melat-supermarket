# Agent decision and evidence report

## Intent and outcome
- Original hypothesis / task brief:
- Actual problem addressed:
- Definition of done:
- Outcome: met / partial / not met

## Decisions and assumptions
| Decision | Alternatives | Evidence / rationale | Human confirmation? |
|---|---|---|---|

## Change inventory
- Commit SHA:
- Files changed and why:
- Schema/API/ledger/permission changes:

## Verification evidence
| Check / command | Exit status | Artifact / log | What it proves | What it does not prove |
|---|---:|---|---|---|

Record exact arithmetic and fixtures. Distinguish unit, integration, E2E, invariant/property, migration/differential, and manual checks. Never use production database/payment credentials or live transactions.

## Invariants explicitly exercised
- Journal debit/credit equality:
- Exact ETB/minor-unit arithmetic and rounding:
- Stock ledger append-only / receipt idempotency:
- Split-tender conservation and pending-versus-settled state:
- Offline retry / duplicate protection:
- Role and audit boundaries:

## Independent review
- Fresh context separate from authoring: yes / no
- Trusted REVIEW.md base commit SHA:
- Findings with severity and reproducible evidence:
- Disposition:

## Blind spots and residual risk
- Untested paths / skipped checks:
- Remaining uncertainty:
- Rollback / recovery:

## Owner comprehension check
1. Which invariant would cause the greatest financial or stock error if broken?
2. What important failure case did the checks not exercise?
3. What would you inspect first after a reconciliation discrepancy?

## Human decision record
- Finance/operations/security/migration approval and approver:
- Merge approval:
- Production release approval:

A report is not approval. A passing check proves only the assertions executed.


## Base-branch refresh rule
When the target branch advances, record the exact new base commit and re-run the trusted-policy, diff-hygiene, and project verification workflows before merging. A previously passing check against an older base does not validate the updated merge candidate.
