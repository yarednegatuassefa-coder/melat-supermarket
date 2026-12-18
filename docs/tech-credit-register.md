# Project Tech Credit Register

This register records material work deliberately deferred because a future model, agent or tool may make it materially cheaper or better. The portfolio standard is authoritative: [Tech Credit Standard](https://github.com/yarednegatuassefa-coder/home/blob/main/standards/tech-credit.md).

A deferral is not approved merely because a capability is difficult or unfinished. Record the minimum useful work delivered now, the cost of waiting, a fallback, and an evidence-based reassessment trigger. Never use this register to defer security, financial correctness, safety, legal obligations or essential customer learning.

## MS-TC-001 — AI-generated narrative summaries of operational reports

- **ID / date:** MS-TC-001 / 2026-12-18
- **Capability deferred and scope boundary:** Defer AI-generated narrative summaries and conversational interpretation of aggregate sales, margin, stock and supplier reports. Do not defer deterministic report calculations, exact-money handling, stock integrity, reconciliation, or manager access to source figures.
- **Why it is safe to defer:** The current V1 can operate from deterministic reports and source records. The repository already defines SKU-level repeat-demand and product-economics measures; customer retention and LTV are explicitly not measurable in the current schema and must not be inferred.
- **Expected model/tool improvement and the specific work it simplifies:** Better grounded summarization and numeric consistency may reduce the time needed to explain approved aggregate reports. The model must consume only allowlisted report facts and must not calculate authoritative financial values.
- **Thin slice delivered now:** Maintain deterministic local aggregate reports and source/period identifiers. The existing aggregate-summary policy seam remains disconnected from authoritative reports and write paths until tests and owner/accountant review pass.
- **Dependencies and essential data to capture now:** Posted journal-backed figures, report period, source identifiers, exact decimal values, pending-tender exclusion, metric definitions and reconciliation evidence. Keep customer-level retention claims out of V1.
- **Cost of waiting:** Low for narrative automation; operational decision-making can use source reports. Moderate manual explanation effort. High cost if source figures, reconciliation or definitions are missing—those are not deferred.
- **Risk rating and fallback:** High if generated text can alter or misstate financial interpretation. Fallback is deterministic reports with human interpretation. AI cannot post journals, alter stock, approve purchases, settle tenders or make financial decisions.
- **Owner:** Melat product owner / authorized store manager, with accountant review.
- **Reassessment date or measurable trigger:** 2027-03-18, after dependency-backed tests, store-owner acceptance of deterministic reports, and a synthetic benchmark for factual consistency and numeric grounding.
- **Decision:** Defer narrative AI; build and verify the deterministic operational reporting foundation now.
- **Evidence and assumptions:** README documents the local-first architecture, exact-money and operational acceptance principles, and the read-only weekly aggregate sales report. `harness/progress.md` entry REPEAT-DEMAND-ECONOMICS-001 records that customer retention/LTV are not measurable because V1 has no customer table or identifier. Entry LETTER5-PILOT-002 says the draft summary seam remains disconnected pending CI and owner/accountant review.

## Build-now boundaries

- Resolve and verify exact-money, cash-drawer, payment settlement, stock movement, journal balance, backup/restore and local store acceptance. The 2026-12-08 progress entry records blocked full builds/type checks due missing dependencies and TypeScript errors; these are verification blockers, not Tech Credit.
- Keep local PostgreSQL/API as the authoritative writable ledger. Do not substitute a cloud database or use AI to post financial or inventory changes.

## Entry template

- **ID / date:**
- **Capability deferred and scope boundary:**
- **Why it is safe to defer:**
- **Expected model/tool improvement and the specific work it simplifies:**
- **Thin slice delivered now:**
- **Dependencies and essential data to capture now:**
- **Cost of waiting:** revenue / customers / learning / reliability / security / compliance / maintenance
- **Risk rating and fallback:**
- **Owner:**
- **Reassessment date or measurable trigger:**
- **Decision:** defer / build now / thin-slice / cancel
- **Evidence and assumptions:**

## Reassessment

Record actual model/tool performance on a representative task, quality, autonomy, human verification burden, failure recovery and total cost. Re-decide: build now, continue with fresh evidence and a new date, thin-slice, or cancel. Do not roll forward without new evidence.
