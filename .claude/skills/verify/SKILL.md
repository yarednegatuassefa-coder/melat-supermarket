---
name: verify
description: Verify Melat accounting, inventory, and payment changes.
---

1. Read AGENTS.md, business rules, architecture, acceptance plan, and harness progress.
2. Run git diff --check, npm run harness:check, npm run architecture:check, npm run build, and npm test.
3. Test journal balance, exact ETB arithmetic, one-time goods receipt, returns, WAC snapshots, pending-vs-settled tenders, split tender equality, and offline retries with synthetic fixtures.
4. Never migrate, seed, or write production data or connect live payment providers.
5. Record exact evidence and unresolved manual acceptance.
