import test from "node:test";
import assert from "node:assert/strict";
import type { Pool } from "pg";
import { run as runExpirySummary } from "../agent/servers/inventory/expiry-summary.js";
import { run as runStockSummary } from "../agent/servers/inventory/stock-summary.js";

test("inventory expiry tool returns only bounded aggregate batch counts and quantities", async () => {
  let sql = "";
  const fakePool = {
    query: async (statement: string) => {
      sql = statement;
      return {
        rows: [{
          as_of_date: "2026-12-17",
          expired_batch_count: 3,
          expiring_batch_count: 5,
          expired_units: "12.5000",
          expiring_units: "38.2500",
        }],
      };
    },
  } as unknown as Pool;

  const result = await runExpirySummary(fakePool);
  assert.deepEqual(result, {
    asOfDate: "2026-12-17",
    horizonDays: 30,
    expiredBatchCount: 3,
    expiringBatchCount: 5,
    expiredUnits: "12.5000",
    expiringUnits: "38.2500",
    source: "inventory_batches + products",
    note: "Aggregate operational signal only; physically inspect batches and reconcile the stock ledger before any markdown, disposal or adjustment.",
  });
  assert.ok(sql.includes("Africa/Addis_Ababa"));
  assert.match(sql, /INTERVAL '30 days'/);
  assert.match(sql, /p\.is_active = true/);
  assert.match(sql, /b\.remaining_quantity > 0/);
  assert.match(sql, /COUNT\(\*\)/);
  assert.match(sql, /SUM\(b\.remaining_quantity\)/);
  assert.doesNotMatch(sql, /supplier_id|batch_code|acquisition_unit_cost|customer|payment|journal/i);
});

test("inventory expiry tool handles an empty aggregate result safely", async () => {
  const fakePool = {
    query: async () => ({ rows: [] }),
  } as unknown as Pool;
  const result = await runExpirySummary(fakePool);
  assert.equal(result.expiredBatchCount, 0);
  assert.equal(result.expiringBatchCount, 0);
  assert.equal(result.expiredUnits, "0.0000");
  assert.equal(result.expiringUnits, "0.0000");
});

test("existing stock summary remains aggregate-only and unchanged", async () => {
  let sql = "";
  const fakePool = {
    query: async (statement: string) => {
      sql = statement;
      return { rows: [{ active_products: 20, zero_stock_products: 2 }] };
    },
  } as unknown as Pool;
  const result = await runStockSummary(fakePool);
  assert.equal(Number(result.active_products), 20);
  assert.equal(Number(result.zero_stock_products), 2);
  assert.match(sql, /COUNT\(\*\)/);
  assert.match(sql, /inventory_balances/);
  assert.doesNotMatch(sql, /customer|supplier|payment|transaction/i);
});
