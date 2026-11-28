---
name: verify
description: Verify Melat accounting, inventory, and payment changes.
---

1. Read AGENTS.md, business rules, architecture, acceptance plan, and harness progress.
2. Run git diff --check, npm run harness:check, npm run architecture:check, npm run build, and npm test.
3. Test journal balance, exact ETB arithmetic, one-time goods receipt, returns, WAC snapshots, pending-vs-settled tenders, split tender equality, and offline retries with synthetic fixtures.
4. Never migrate, seed, or write production data or connect live payment providers.
5. Record exact evidence and unresolved manual acceptance.


## Evidence-first completion protocol

Before non-trivial work, write a task brief in `.github/agent-task-brief.md`: state the requester's hypothesis, objective, user impact, constraints, exclusions, risks, and observable definition of done. Do not silently invent product intent. After implementation, produce `docs/engineering/agent-evidence-report-template.md` with exact commands, exit codes, artifacts, assumptions and decisions, what each check proves and does not prove, skipped checks, unresolved risks, rollback, and an owner comprehension quiz. Read command output before relying on the agent summary.

Verification sequence: diff/static checks; unit/integration tests; relevant E2E user journeys on test data; property/invariant checks (for example balanced journals, exact minor-unit arithmetic, receipt idempotency, tender conservation); differential checks for behavior-preserving migrations; and fresh-context independent review against base-branch REVIEW.md. Exercise boundary, malformed, retry, concurrency, and failure cases. Never label a check E2E unless it ran a user journey against a running test instance. A green check proves only the assertions it executed; it does not prove accounting, stock, payment, or production readiness beyond those assertions. Base-branch REVIEW.md remains authoritative if a PR edits policy. After three bounded repair attempts, stop and escalate. Humans retain financial, product, security, migration, merge, and release judgment.
