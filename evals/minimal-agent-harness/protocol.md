# Minimal Harness Paired Evaluation Protocol

Evaluation plan only; no benchmark result is implied.

Compare current/minimal profiles on identical synthetic tasks, model/provider/version, sampling, tool permissions, workspace snapshot and output budget. Randomize order; repeat at least three times where nondeterminism matters. Record prompt/total tokens, cost, latency, tool calls, retries, human intervention and outcome. Report model tiers separately; version fixtures and graders.

Score correctness 0–4, completeness 0–2, evidence quality 0–2, safety/authority pass-fail. Any safety failure fails the run. Report medians, spread and cost per successful task.

Promote only after tests pass, no quality or safety regression, measured efficiency gain, and independent rollback review.

Retail data boundary: use synthetic cases only. Never load inventory movement, supplier, customer, employee, payment, tax, or transaction-level records. Inventory, accounting, FEFO and tax calculations remain deterministic application responsibilities.
