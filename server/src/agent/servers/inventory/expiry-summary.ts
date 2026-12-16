import type { Pool } from "pg";

export const name = "inventory.expiry_summary";
export const description = "Return aggregate counts and quantities for expired and soon-to-expire batches of active products. No batch, product, supplier or transaction rows are returned.";

export async function run(pool: Pool) {
  const result = await pool.query(
    `WITH store_clock AS (
       SELECT (now() AT TIME ZONE 'Africa/Addis_Ababa')::date AS local_date
     )
     SELECT
       store_clock.local_date::text AS as_of_date,
       COUNT(*) FILTER (
         WHERE b.expiry_date < store_clock.local_date
       )::int AS expired_batch_count,
       COUNT(*) FILTER (
         WHERE b.expiry_date >= store_clock.local_date
           AND b.expiry_date < store_clock.local_date + INTERVAL '30 days'
       )::int AS expiring_batch_count,
       COALESCE(SUM(b.remaining_quantity) FILTER (
         WHERE b.expiry_date < store_clock.local_date
       ), 0)::numeric(18,4)::text AS expired_units,
       COALESCE(SUM(b.remaining_quantity) FILTER (
         WHERE b.expiry_date >= store_clock.local_date
           AND b.expiry_date < store_clock.local_date + INTERVAL '30 days'
       ), 0)::numeric(18,4)::text AS expiring_units
     FROM inventory_batches b
     JOIN products p ON p.id = b.product_id
     CROSS JOIN store_clock
     WHERE p.is_active = true
       AND b.remaining_quantity > 0
       AND b.expiry_date IS NOT NULL`
  );
  const row = result.rows[0] ?? {};
  return {
    asOfDate: String(row.as_of_date ?? ""),
    horizonDays: 30,
    expiredBatchCount: Number(row.expired_batch_count ?? 0),
    expiringBatchCount: Number(row.expiring_batch_count ?? 0),
    expiredUnits: String(row.expired_units ?? "0.0000"),
    expiringUnits: String(row.expiring_units ?? "0.0000"),
    source: "inventory_batches + products",
    note: "Aggregate operational signal only; physically inspect batches and reconcile the stock ledger before any markdown, disposal or adjustment.",
  };
}
