import assert from "node:assert/strict";
import test from "node:test";
import { createLoginRateLimiter } from "./login-rate-limit.js";

test("allows the configured number of attempts and blocks the next", () => {
  const check = createLoginRateLimiter({ limit: 3, windowMs: 60_000 });
  assert.equal(check("192.0.2.1", 1_000).allowed, true);
  assert.equal(check("192.0.2.1", 1_001).allowed, true);
  assert.equal(check("192.0.2.1", 1_002).allowed, true);
  const blocked = check("192.0.2.1", 1_003);
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.retryAfterSeconds, 60);
});

test("starts a fresh window after expiry", () => {
  const check = createLoginRateLimiter({ limit: 1, windowMs: 1_000 });
  assert.equal(check("192.0.2.1", 5_000).allowed, true);
  assert.equal(check("192.0.2.1", 5_500).allowed, false);
  assert.equal(check("192.0.2.1", 6_000).allowed, true);
});

test("isolates attempt buckets by client key", () => {
  const check = createLoginRateLimiter({ limit: 1 });
  assert.equal(check("192.0.2.1", 10).allowed, true);
  assert.equal(check("192.0.2.1", 11).allowed, false);
  assert.equal(check("192.0.2.2", 11).allowed, true);
});

test("fails closed for new keys when the bounded store is full", () => {
  const check = createLoginRateLimiter({ limit: 2, maxKeys: 1, windowMs: 5_000 });
  assert.equal(check("192.0.2.1", 10).allowed, true);
  assert.equal(check("192.0.2.2", 11).allowed, false);
  assert.equal(check("192.0.2.1", 12).allowed, true);
  assert.equal(check("192.0.2.2", 5_010).allowed, true);
});
