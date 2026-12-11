// gm-c9g.10: punch card layout contract.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readPackSize, columnsFor, boxes, RENEW_AT, PACK_MAX } from "../src/lib/punch-card.ts";

test("readPackSize accepts 1..PACK_MAX whole numbers only", () => {
  assert.equal(readPackSize("12"), 12);
  assert.equal(readPackSize(" 8 "), 8);
  assert.equal(readPackSize(String(PACK_MAX)), PACK_MAX);
  for (const bad of ["", "0", String(PACK_MAX + 1), "12.5", "-3", "ten", "1e2"]) assert.equal(readPackSize(bad), null, bad);
});

test("one box per session, numbered 1..n, in a grid of columnsFor(n)", () => {
  for (const n of [1, 3, 8, 10, 12, 24, 25, 40, 60]) {
    const b = boxes(n), cols = columnsFor(n);
    assert.equal(b.length, n);
    assert.deepEqual(b.map((x) => x.n), Array.from({ length: n }, (_, i) => i + 1));
    assert.ok(b.every((x) => x.col < cols), `cols ${n}`);
    assert.equal(Math.max(...b.map((x) => x.row)) + 1, Math.ceil(n / cols), `rows ${n}`);
  }
});

test("renewal flag sits on the last 3 boxes (all boxes for a pack of 3 or fewer)", () => {
  assert.deepEqual(boxes(12).filter((x) => x.renew).map((x) => x.n), [10, 11, 12]);
  assert.deepEqual(boxes(2).filter((x) => x.renew).map((x) => x.n), [1, 2]);
  assert.equal(boxes(8).filter((x) => x.renew).length, RENEW_AT);
});
