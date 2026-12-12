// gm-ob5 (compliance gy-43ssa4): no page the site serves by itself may load fonts or anything else from a Google host.
// public/404.html loaded Google Fonts, so any missing URL sent the visitor's IP to Google before consent while /privacy
// says nothing from Google loads before Accept. Fonts come from /fonts/ on our own origin.
//
// Run: node --test tests/no-google-fonts.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const GOOGLE_HOSTS = /fonts\.googleapis\.com|fonts\.gstatic\.com|googleapis\.com|gstatic\.com/i;
const files = ["index.html", ...readdirSync("public").filter((n) => n.endsWith(".html")).map((n) => join("public", n))];

for (const f of files) {
  test(`${f} names no Google host`, () => {
    assert.doesNotMatch(readFileSync(f, "utf8"), GOOGLE_HOSTS);
  });
}

test("404 page takes its fonts from our own /fonts/", () => {
  const h = readFileSync("public/404.html", "utf8");
  assert.match(h, /<link rel="stylesheet" href="\/fonts\/fonts\.css" \/>/);
  assert.ok(files.includes(join("public", "404.html")));
});
