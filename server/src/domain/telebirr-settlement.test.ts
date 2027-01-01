import { test } from "node:test";
import assert from "node:assert/strict";
import { calculateTelebirrSettlement } from "./telebirr-settlement.js";

test("calculates net payout exactly from gross collections and fees", () => {
  assert.deepEqual(calculateTelebirrSettlement("1250.50", "7.25"), {
    grossAmount: "1250.5000",
    feeAmount: "7.2500",
    netAmount: "1243.2500",
  });
});

test("supports zero provider fees", () => {
  assert.equal(calculateTelebirrSettlement("100.00", "0").netAmount, "100.0000");
});

test("rejects zero or negative gross collections", () => {
  assert.throws(() => calculateTelebirrSettlement("0", "0"), /greater than zero/);
  assert.throws(() => calculateTelebirrSettlement("-1", "0"), /greater than zero/);
});

test("rejects negative fees and fees greater than gross", () => {
  assert.throws(() => calculateTelebirrSettlement("10", "-0.01"), /cannot be negative/);
  assert.throws(() => calculateTelebirrSettlement("10", "10.01"), /cannot exceed gross/);
});
