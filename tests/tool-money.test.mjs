// gm-c9g.2 (qa gm-c9g.2.1 round 3): amounts typed the way Indian trainers write them, and the reminder text built from them.
// Imports the real module (src/lib/tool-money.ts) through Node's type stripping: no copy of the logic lives here.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readAmount, parseAmount, inr, reminderText } from "../src/lib/tool-money.ts";

const ok = (value) => ({ value, valid: true });
const bad = { value: 0, valid: false };

test("readAmount: grouping, currency marks and k", () => {
  const cases = [
    ["1,500", ok(1500)], ["1,50,000", ok(150000)], ["8000.50", ok(8000.5)], ["₹ 2 000", ok(2000)],
    ["Rs 800", ok(800)], ["Rs. 800", ok(800)], ["rs800", ok(800)], ["INR 800", ok(800)], ["₹800", ok(800)], ["800/-", ok(800)],
    ["1.5k", ok(1500)], ["2K", ok(2000)], ["", ok(0)], ["   ", ok(0)], ["0", ok(0)],
  ];
  for (const [input, want] of cases) assert.deepEqual(readAmount(input), want, `readAmount(${JSON.stringify(input)})`);
});

test("readAmount: refuses what it cannot read instead of guessing (never 1.5k -> 1.5)", () => {
  for (const input of ["abc", "1.5x", "1.2.3", "-500", "1.5 lakh", "₹", "k"]) {
    assert.deepEqual(readAmount(input), bad, `readAmount(${JSON.stringify(input)})`);
    assert.equal(parseAmount(input), 0);
  }
});

test("inr: Indian grouping, paise as two digits only when present", () => {
  assert.equal(inr(150000), "₹1,50,000");
  assert.equal(inr(8000.5), "₹8,000.50");
  assert.equal(inr(18000), "₹18,000");
  assert.equal(inr(0), "₹0");
});

const base = { client: "Aman", amount: 0, due: "", left: "2", upi: "", trainer: "" };

test("reminderText: with an amount, every situation names it", () => {
  const a = { ...base, amount: parseAmount("1,50,000") };
  assert.match(reminderText("before", a), /The next pack is ₹1,50,000\./);
  assert.match(reminderText("due", a), /Your fee of ₹1,50,000 is due today\. Please pay today\./);
  assert.match(reminderText("late", { ...a, due: "2026-12-05" }), /Your fee of ₹1,50,000 was due on 5 Dec\./);
});

test("reminderText: with no readable amount, no sentence names a figure", () => {
  for (const raw of ["", "abc"]) {
    const a = { ...base, amount: parseAmount(raw) };
    for (const tone of ["before", "due", "late"]) {
      const t = reminderText(tone, a);
      assert.doesNotMatch(t, /the fee|₹/, `${tone} with amount ${JSON.stringify(raw)}: ${t}`);
    }
    assert.match(reminderText("due", a), /^Hi Aman,\nYour fee is due today\. Please pay today\./);
    assert.match(reminderText("late", a), /Your fee is overdue\./);
    assert.match(reminderText("before", a), /Please pay for the next pack so we keep going without a break\./);
  }
});

test("reminderText: classes left, UPI and sign-off", () => {
  assert.match(reminderText("before", { ...base, left: "0" }), /Your pack is finished\./);
  assert.match(reminderText("before", { ...base, left: "1" }), /You have 1 class left/);
  const t = reminderText("due", { ...base, amount: 800, upi: " riya@okaxis ", trainer: "Riya" });
  assert.equal(t, "Hi Aman,\nYour fee of ₹800 is due today. Please pay today.\nUPI: riya@okaxis\nThank you!\nRiya");
});
