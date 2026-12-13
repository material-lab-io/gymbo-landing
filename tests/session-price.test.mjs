// gm-inh.5: the session price maths. Imports the real module through Node's type stripping.
import { test } from "node:test";
import assert from "node:assert/strict";
import { priceSessions, roundUp10 } from "../src/lib/session-price.ts";

const packs = [{ size: "8", discount: "" }, { size: "12", discount: "5" }, { size: "24", discount: "10" }];
const input = (over = {}) => ({ income: "60,000", sessions: "25", costs: "", share: "", cancel: "", gst: "", gstMode: "on-top", packs, ...over });

test("rate: (income + costs) over 4 weeks of paid sessions, rounded up to ₹10", () => {
  const r = priceSessions(input());
  assert.equal(r.state, "ok");
  assert.equal(r.paidSessions, 100);
  assert.equal(r.rate, 600);
  assert.deepEqual(r.packs, [{ size: 8, price: 4800, perSession: 600 }, { size: 12, price: 6840, perSession: 570 }, { size: 24, price: 12960, perSession: 540 }]);
});

test("costs, gym share and cancellations all raise the rate", () => {
  // (60000 + 5000) / (25 * 4 * 0.9) / 0.7 = 1031.7 -> 1040
  assert.equal(priceSessions(input({ costs: "5000", share: "30%", cancel: "10" })).rate, 1040);
});

test("GST: an included rate is carried in the price, an on-top rate is not", () => {
  assert.equal(priceSessions(input({ gst: "10", gstMode: "included" })).rate, 660);
  assert.equal(priceSessions(input({ gst: "10", gstMode: "on-top" })).rate, 600);
  assert.equal(priceSessions(input()).gst, null);
});

test("float noise does not add ₹10", () => {
  assert.equal(roundUp10(500.0000000001), 500);
  assert.equal(roundUp10(500.01), 510);
});

test("states: empty, zero sessions, 100% and unreadable", () => {
  assert.equal(priceSessions(input({ income: "" })).state, "empty");
  assert.equal(priceSessions(input({ sessions: "" })).state, "empty");
  assert.equal(priceSessions(input({ sessions: "0" })).state, "zero-sessions");
  assert.equal(priceSessions(input({ share: "100" })).state, "over-100");
  assert.equal(priceSessions(input({ cancel: "100" })).state, "over-100");
  assert.equal(priceSessions(input({ packs: [{ size: "8", discount: "100" }] })).state, "over-100");
  assert.deepEqual(priceSessions(input({ costs: "lots" })), { state: "unreadable", field: "costs" });
});

test("a blank pack size is left off the card", () => {
  assert.equal(priceSessions(input({ packs: [{ size: "", discount: "" }, { size: "10", discount: "" }] })).packs.length, 1);
});
