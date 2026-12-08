import test from "node:test";
import assert from "node:assert/strict";
import { formatMoney, fromMinorUnits, toMinorUnits } from "../src/domain/money.ts";

test("decimal parser handles whole digits and four-place decimals exactly", () => {
  assert.equal(toMinorUnits("0"), 0n);
  assert.equal(toMinorUnits("12"), 120_000n);
  assert.equal(toMinorUnits("12.3456"), 123_456n);
  assert.equal(toMinorUnits(" 0012.3 "), 123_000n);
  assert.equal(fromMinorUnits(toMinorUnits("12.3456")), "12.3456");
});

test("money formatting retains exact units for negative and large values", () => {
  assert.equal(formatMoney("-12.0001"), "ETB -12.0001");
  assert.equal(formatMoney("12345678901234567890.1234"), "ETB 12,345,678,901,234,567,890.1234");
});

test("parser rejects malformed and over-precision financial values", () => {
  for (const value of ["", " ", "1.00001", "1.", ".5", "1e3", "NaN", "Infinity", "ETB 1", "1,000", "1.2.3"]) {
    assert.throws(() => toMinorUnits(value), /Invalid monetary amount/, `expected ${JSON.stringify(value)} to be rejected`);
  }
});

test("parser rejects non-finite numeric values rather than coercing them", () => {
  for (const value of [Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]) {
    assert.throws(() => toMinorUnits(value), /Invalid monetary amount/);
  }
});
