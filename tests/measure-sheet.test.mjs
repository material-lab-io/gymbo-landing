// gm-inh.5: measurement sheet logic, including the opt-in storage rule. Imports the real module.
import { test } from "node:test";
import assert from "node:assert/strict";
import { analyse, emptyRow, keepSheet, loadSheet, readFigure, MAX_ROWS, STORE_KEY } from "../src/lib/measure-sheet.ts";

const row = (date, values) => ({ date, values: { ...emptyRow().values, ...values } });
const memory = () => { const m = new Map(); return { m, getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) }; };

test("readFigure: comma is a decimal point, junk is refused", () => {
  assert.equal(readFigure("72,5").value, 72.5);
  assert.equal(readFigure("").value, null);
  for (const bad of ["abc", "-2", "1,500", "72.555"]) assert.equal(readFigure(bad).valid, false, bad);
});

test("change is latest minus first filled cell, rows sorted by date, blanks skipped", () => {
  const a = analyse([row("2026-12-01", { waist: "90", weight: "80" }), row("2026-11-01", { waist: "94.5" }), row("2026-12-13", { waist: "88" }), row("", { waist: "1" })]);
  assert.equal(a.state, "ok");
  assert.deepEqual(a.rows.map((r) => r.date), ["2026-11-01", "2026-12-01", "2026-12-13"]);
  assert.equal(a.change.waist, -6.5);
  assert.equal(a.change.weight, null);
  assert.deepEqual(a.series.weight, [{ date: "2026-12-01", value: 80 }]);
});

test("states and the row cap", () => {
  assert.equal(analyse([emptyRow()]).state, "empty");
  assert.equal(analyse([row("2026-12-01", { arm: "30" })]).state, "one");
  assert.equal(analyse(Array.from({ length: 12 }, (_, i) => row(`2026-01-${String(i + 1).padStart(2, "0")}`, { arm: "30" }))).rows.length, MAX_ROWS);
});

test("storage is opt-in: nothing written unticked, unticking removes it", () => {
  const s = memory();
  const sheet = { name: "A", unit: "inch", rows: [row("2026-12-01", { waist: "34" })] };
  keepSheet(s, false, sheet);
  assert.equal(s.m.size, 0);
  keepSheet(s, true, sheet);
  assert.deepEqual(loadSheet(s), sheet);
  keepSheet(s, false, sheet);
  assert.equal(s.m.has(STORE_KEY), false);
});

test("broken or refused storage never throws", () => {
  const s = memory();
  s.setItem(STORE_KEY, "{nope");
  assert.equal(loadSheet(s), null);
  s.setItem(STORE_KEY, JSON.stringify({ rows: [null] }));
  assert.equal(loadSheet(s).rows[0].date, "");
  const refuse = { getItem() { throw new Error("denied"); }, setItem() { throw new Error("full"); }, removeItem() {} };
  assert.equal(loadSheet(refuse), null);
  assert.equal(keepSheet(refuse, true, { name: "", unit: "cm", rows: [] }), false);
});
