# Agent evaluation baseline — Melat Supermarket

Status: **seeded, not yet executed**
Case type: synthetic financial-integrity smoke test
Case ID: MELAT-SUPERMARKET-AGENT-001

This initial fixture is not a complete evaluation suite and is not evidence of a pass. Expand with synthetic journal, WAC/FEFO, duplicate posting, refund, concurrency and role-denial cases before promoting any workflow.

Use the Home [Agent Operating System](https://github.com/yarednegatuassefa-coder/home/blob/main/standards/agent-operating-system.md) and [binary evaluation grader](https://github.com/yarednegatuassefa-coder/home/blob/main/templates/agent-eval-grader.md).

Use only synthetic fixtures and a disposable test database. Any money, stock, settlement, authorization or audit-integrity failure is a critical blocker. Never report a pass rate until cases are actually run.

## Test fixture hygiene
The PostgreSQL integration suite's FEFO expiry dates must be relative to `CURRENT_DATE`; fixed historical dates eventually become expired and invalidate the test. See the test-only correction merged in PR #26.
