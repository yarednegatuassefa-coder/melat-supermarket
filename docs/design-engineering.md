# Melat Supermarket — Design Engineering Contract

Follow the portfolio [Design Engineering Standard](https://github.com/yarednegatuassefa-coder/home/blob/main/standards/portfolio-design-engineering.md) and [shared design skill](https://github.com/yarednegatuassefa-coder/home/blob/main/skills/portfolio-design-engineering/SKILL.md). Reuse the existing Emil Kowalski guidance selectively.

## Product direction
An operational interface optimized for cashier throughput and inventory accuracy. Prefer direct manipulation, predictable keyboard/scan flows, readable high-density tables, strong status labels and fast recovery over decorative visual effects.

## Critical workflows
- POS sale and payment confirmation.
- SKU lookup, stock movement and stock counts.
- Receiving, purchasing and supplier invoices.
- Expiry/FEFO, WAC costing and replenishment.
- Cash, payment, stock and ledger reconciliation.

## Non-negotiable interaction semantics
- Never confuse cart, pending payment, completed payment, refund, void or settlement.
- Keep stock-on-hand, reserved, received, damaged, expired and adjusted quantities distinct.
- Preserve ETB precision and visible units; do not hide rounding or tax context.
- Critical POS tasks must remain usable by keyboard/scanner with minimal pointer travel.
- Provide clear offline/connection-loss and retry states; prevent duplicate transactions.
- Avoid motion and visual effects in checkout and other time-critical operations.

## Evaluation
Measure median checkout time, line-item correction rate, stock-adjustment errors, reconciliation exceptions, keyboard/scanner completion and offline recovery. Use synthetic transactions and fixtures only. Design changes cannot bypass financial, inventory, payment, audit or human-approval controls.

## Tool selection
- Use **UI UX Pro Max** for targeted POS/inventory workflow pattern research and **Impeccable** for audit/critique.
- Use **Dimensional Drawing** to specify complex reusable components (scanner-first item entry, stock adjustment, dense table, approval dialog).
- Use **Emil Kowalski** only for subtle interaction feedback outside cashier-critical paths.
- Do not add GSAP or ornamental motion to checkout, payment, stock adjustment or reconciliation.
