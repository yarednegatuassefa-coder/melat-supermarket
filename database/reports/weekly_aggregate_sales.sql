-- Melat Supermarket — local-only, aggregate operating report
-- Read-only: no INSERT/UPDATE/DELETE/DDL, no customer or employee identifiers.
-- Run ONLY on the authoritative store PC against the local Melat database.
-- Never point this report at Vercel, Neon, or an internet-exposed database.
--
-- Before running, set the 28-complete-day window below (Africa/Addis_Ababa).
-- Example for a report prepared on 8 Dec 2026: 10 Nov 2026 through 7 Dec 2026.
-- Use a SQL client with the melat_app read-only reporting role if one is configured.
-- If not, ask the owner/administrator to provision a SELECT-only role; do not use
-- an application owner credential merely for convenience.
--
-- IMPORTANT INTERPRETATION:
-- 1. SKU sales and WAC COGS below are PRE-REFUND. Refunds are separately totalled
--    because the V1 refund table is sale-level, not SKU-line allocated.
-- 2. A sale/payment marked settled in the POS is not independent bank settlement.
--    Match electronic tender totals to the bank/provider statement privately.
-- 3. Current inventory is a point-in-time snapshot, not historical stock cover.
-- 4. This report does not calculate customer retention: V1 has no customer identity.
--
-- Set these psql variables before execution:
--   \set window_start '2026-11-10'
--   \set window_end_exclusive '2026-12-08'
--
-- The report uses local dates, converts boundaries to timestamptz, and returns
-- aggregate fields only. Keep SKU-level output inside Melat's restricted workspace.

\set window_start '2026-11-10'
\set window_end_exclusive '2026-12-08'

BEGIN TRANSACTION READ ONLY;
SET LOCAL TIME ZONE 'Africa/Addis_Ababa';

-- 1. SKU demand and pre-refund product economics.
WITH bounds AS (
  SELECT
    (:'window_start'::date::timestamp AT TIME ZONE 'Africa/Addis_Ababa') AS start_at,
    (:'window_end_exclusive'::date::timestamp AT TIME ZONE 'Africa/Addis_Ababa') AS end_at
)
SELECT
  p.sku,
  p.name_en AS product_name,
  COALESCE(pc.name, 'Uncategorised') AS category,
  SUM(sl.quantity) AS gross_units_sold_before_returns,
  COUNT(DISTINCT (s.sold_at AT TIME ZONE 'Africa/Addis_Ababa')::date) AS selling_days,
  COUNT(DISTINCT date_trunc('week', s.sold_at AT TIME ZONE 'Africa/Addis_Ababa')) AS active_weeks,
  SUM(sl.line_total - sl.tax_amount) AS net_line_sales_ex_tax_before_refunds_etb,
  SUM(sl.quantity * sl.unit_wac_snapshot) AS wac_cogs_before_refunds_etb,
  SUM((sl.line_total - sl.tax_amount) - (sl.quantity * sl.unit_wac_snapshot)) AS gross_contribution_before_refunds_etb,
  CASE
    WHEN SUM(sl.line_total - sl.tax_amount) = 0 THEN NULL
    ELSE ROUND(
      100 * SUM((sl.line_total - sl.tax_amount) - (sl.quantity * sl.unit_wac_snapshot))
      / SUM(sl.line_total - sl.tax_amount), 2
    )
  END AS gross_margin_before_refunds_pct
FROM sales s
JOIN sale_lines sl ON sl.sale_id = s.id
JOIN products p ON p.id = sl.product_id
LEFT JOIN product_categories pc ON pc.id = p.category_id
CROSS JOIN bounds b
WHERE s.sold_at >= b.start_at
  AND s.sold_at < b.end_at
  AND s.status IN ('posted', 'partially_refunded', 'refunded')
GROUP BY p.sku, p.name_en, pc.name
ORDER BY gross_contribution_before_refunds_etb DESC, p.sku;

-- 1b. Portfolio-safe category roll-up. This is the only product-sales result
-- intended for transfer to Home, after owner/accountant sign-off.
WITH bounds AS (
  SELECT
    (:'window_start'::date::timestamp AT TIME ZONE 'Africa/Addis_Ababa') AS start_at,
    (:'window_end_exclusive'::date::timestamp AT TIME ZONE 'Africa/Addis_Ababa') AS end_at
)
SELECT
  COALESCE(pc.name, 'Uncategorised') AS category,
  SUM(sl.quantity) AS gross_units_sold_before_returns,
  COUNT(DISTINCT (s.sold_at AT TIME ZONE 'Africa/Addis_Ababa')::date) AS selling_days,
  COUNT(DISTINCT date_trunc('week', s.sold_at AT TIME ZONE 'Africa/Addis_Ababa')) AS active_weeks,
  SUM(sl.line_total - sl.tax_amount) AS net_line_sales_ex_tax_before_refunds_etb,
  SUM(sl.quantity * sl.unit_wac_snapshot) AS wac_cogs_before_refunds_etb,
  SUM((sl.line_total - sl.tax_amount) - (sl.quantity * sl.unit_wac_snapshot)) AS gross_contribution_before_refunds_etb
FROM sales s
JOIN sale_lines sl ON sl.sale_id = s.id
JOIN products p ON p.id = sl.product_id
LEFT JOIN product_categories pc ON pc.id = p.category_id
CROSS JOIN bounds b
WHERE s.sold_at >= b.start_at
  AND s.sold_at < b.end_at
  AND s.status IN ('posted', 'partially_refunded', 'refunded')
GROUP BY pc.name
ORDER BY gross_contribution_before_refunds_etb DESC;

-- 1c. Portfolio-safe current inventory value by category.
SELECT
  COALESCE(pc.name, 'Uncategorised') AS category,
  SUM(ib.quantity_on_hand * ib.weighted_average_cost) AS current_stock_value_etb
FROM inventory_balances ib
JOIN products p ON p.id = ib.product_id
LEFT JOIN product_categories pc ON pc.id = p.category_id
WHERE p.is_active = true
GROUP BY pc.name
ORDER BY category;

-- 2. Store-level refunds: do not allocate to SKUs without line-level linkage.
SELECT
  COUNT(*) FILTER (WHERE status = 'posted') AS posted_refund_count,
  COALESCE(SUM(amount) FILTER (WHERE status = 'posted'), 0) AS posted_refund_amount_etb,
  COUNT(*) FILTER (WHERE status = 'reversed') AS reversed_refund_count,
  COALESCE(SUM(amount) FILTER (WHERE status = 'reversed'), 0) AS reversed_refund_amount_etb
FROM refunds
WHERE posted_at >= (:'window_start'::date::timestamp AT TIME ZONE 'Africa/Addis_Ababa')
  AND posted_at < (:'window_end_exclusive'::date::timestamp AT TIME ZONE 'Africa/Addis_Ababa');

-- 3. Payment-method state totals; independent settlement still needs bank/provider matching.
SELECT
  method,
  status,
  COUNT(*) AS payment_count,
  SUM(amount) AS payment_amount_etb,
  COUNT(*) FILTER (WHERE verified_at IS NOT NULL) AS records_with_verification_timestamp
FROM sale_payments
WHERE created_at >= (:'window_start'::date::timestamp AT TIME ZONE 'Africa/Addis_Ababa')
  AND created_at < (:'window_end_exclusive'::date::timestamp AT TIME ZONE 'Africa/Addis_Ababa')
GROUP BY method, status
ORDER BY method, status;

-- 4. Cash-session close controls in the same window.
SELECT
  status,
  COUNT(*) AS session_count,
  COUNT(*) FILTER (WHERE variance <> 0) AS sessions_with_variance,
  COALESCE(SUM(variance), 0) AS net_recorded_variance_etb,
  COALESCE(SUM(ABS(variance)), 0) AS absolute_recorded_variance_etb
FROM cash_sessions
WHERE opened_at >= (:'window_start'::date::timestamp AT TIME ZONE 'Africa/Addis_Ababa')
  AND opened_at < (:'window_end_exclusive'::date::timestamp AT TIME ZONE 'Africa/Addis_Ababa')
GROUP BY status
ORDER BY status;

-- 5. Current stock snapshot. Retain SKU-level detail inside Melat only.
SELECT
  p.sku,
  p.name_en AS product_name,
  COALESCE(pc.name, 'Uncategorised') AS category,
  ib.quantity_on_hand,
  ib.weighted_average_cost,
  ib.quantity_on_hand * ib.weighted_average_cost AS current_stock_value_etb
FROM inventory_balances ib
JOIN products p ON p.id = ib.product_id
LEFT JOIN product_categories pc ON pc.id = p.category_id
WHERE p.is_active = true
ORDER BY category, p.sku;

-- 6. Accounting control totals: posted journal balances by account.
SELECT
  coa.account_code,
  coa.name_en AS account_name,
  coa.account_type,
  SUM(jl.debit) AS debit_etb,
  SUM(jl.credit) AS credit_etb,
  SUM(jl.debit - jl.credit) AS net_debit_etb
FROM journal_entries je
JOIN journal_lines jl ON jl.journal_entry_id = je.id
JOIN chart_of_accounts coa ON coa.id = jl.account_id
WHERE je.status = 'posted'
  AND je.entry_date >= :'window_start'::date
  AND je.entry_date < :'window_end_exclusive'::date
GROUP BY coa.account_code, coa.name_en, coa.account_type
ORDER BY coa.account_code;

-- 7. Bank reconciliation control records. Statement detail remains private.
SELECT
  status,
  COUNT(*) AS reconciliation_count,
  COALESCE(SUM(difference), 0) AS net_difference_etb,
  COALESCE(SUM(ABS(difference)), 0) AS absolute_difference_etb
FROM bank_reconciliations
WHERE statement_date >= :'window_start'::date
  AND statement_date < :'window_end_exclusive'::date
GROUP BY status
ORDER BY status;

ROLLBACK;
