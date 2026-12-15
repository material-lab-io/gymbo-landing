// gm-s3c.14.3.9.1: automated and test visits must not reach Umami or Google. Every page that loads the Umami tag
// carries ops/test-traffic-guard.js inline, before the tag, and the tag names its before-send hook. The snippet is
// run here against a fake browser. Each check runs on the real files (must pass) and on a mutation (must throw).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";

const ROOT = new URL("..", import.meta.url).pathname;
const read = (p) => readFileSync(join(ROOT, p), "utf8");
const SNIPPET = read("ops/test-traffic-guard.js").trim();
const TAG_RE = /<script async src="https:\/\/analytics\.getgymbo\.com\/script\.js"[^>]*>/;

const SKIP = new Set(["node_modules", ".git", "dist", "dist-ssr", "test-results", "playwright-report"]);
function* walk(dir) {
  for (const name of readdirSync(join(ROOT, dir))) {
    const rel = dir ? `${dir}/${name}` : name;
    if (statSync(join(ROOT, rel)).isDirectory()) { if (!SKIP.has(name)) yield* walk(rel); }
    else if (name.endsWith(".html")) yield rel;
  }
}
const pages = () =>
  [...walk("")].map((f) => [f, read(f)]).filter(([, html]) => html.includes("analytics.getgymbo.com/script.js"));

// ---- the snippet, run against a fake browser ----
function run(snippet, { webdriver = false, search = "", stored = {}, storageThrows = false } = {}) {
  const store = { ...stored };
  const localStorage = storageThrows
    ? { getItem() { throw new Error("blocked"); }, setItem() { throw new Error("blocked"); } }
    : { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } };
  const window = {};
  vm.runInNewContext(snippet, { window, navigator: { webdriver }, location: { search }, localStorage });
  return { window, store, send: (payload) => window.gymboBeforeSend("event", payload) };
}
const PAYLOAD = { url: "/", website: "x" };

function checkBehaviour(snippet) {
  // a normal browser still counts
  assert.equal(run(snippet).send(PAYLOAD), PAYLOAD, "a normal browser must still be counted");
  assert.equal(run(snippet, { search: "?utm_source=instagram" }).send(PAYLOAD), PAYLOAD);
  assert.equal(run(snippet, { search: "?ml_test=10" }).send(PAYLOAD), PAYLOAD, "ml_test=10 is not ml_test=1");
  assert.equal(run(snippet, { storageThrows: true }).send(PAYLOAD), PAYLOAD, "blocked storage alone is a normal visit");
  // automated / test hits are dropped
  assert.equal(run(snippet, { webdriver: true }).send(PAYLOAD), false, "navigator.webdriver must drop the hit");
  assert.equal(run(snippet, { search: "?ml_test=1" }).send(PAYLOAD), false, "?ml_test=1 must drop the hit");
  assert.equal(run(snippet, { search: "?a=b&ml_test=1&c=d" }).send(PAYLOAD), false, "ml_test=1 among other params");
  assert.equal(run(snippet, { stored: { "umami.disabled": "1" } }).send(PAYLOAD), false, "umami.disabled must drop the hit");
  assert.equal(run(snippet, { search: "?ml_test=1", storageThrows: true }).send(PAYLOAD), false, "ml_test=1 works with blocked storage");
  // ?ml_test=1 sticks as soon as the page loads, so the next page of the same browser stays out too
  const r = run(snippet, { search: "?ml_test=1" });
  assert.equal(r.store["umami.disabled"], "1", "ml_test=1 must set umami.disabled for the following pages");
  assert.equal(run(snippet).store["umami.disabled"], undefined, "a normal visit must not set umami.disabled");
  // the hook the consent loader calls
  assert.equal(run(snippet, { webdriver: true }).window.gymboIsTest(), true);
  assert.equal(run(snippet).window.gymboIsTest(), false);
}

// ---- every page ----
function checkPages(list, snippet) {
  assert.ok(list.length >= 30, `only ${list.length} pages carry the Umami tag: the file list is wrong, not the site`);
  for (const [file, html] of list) {
    const tag = html.match(TAG_RE);
    assert.ok(tag, `${file}: Umami tag not matched`);
    assert.match(tag[0], /data-before-send="gymboBeforeSend"/, `${file}: tag has no data-before-send`);
    assert.match(tag[0], /data-domains="getgymbo\.com,www\.getgymbo\.com"/, `${file}: data-domains changed`);
    assert.equal(html.split(snippet).length - 1, 1, `${file}: the guard snippet must appear exactly once`);
    assert.ok(html.indexOf(snippet) < html.indexOf(tag[0]), `${file}: the guard must sit before the Umami tag`);
    assert.ok(html.includes(`<script>${snippet}</script>`), `${file}: the guard must be its own inline script`);
  }
}

test("the guard drops webdriver, ml_test=1 and umami.disabled hits, and keeps a normal visit", () => {
  checkBehaviour(SNIPPET);
});
test("every page with the Umami tag carries the guard before it and names the before-send hook", () => {
  checkPages(pages(), SNIPPET);
});

function mutate(src, from, to) {
  const out = src.replace(from, to);
  assert.notEqual(out, src, `mutation did not hit: ${from}`);
  return out;
}
test("CONTROL: a guard that ignores navigator.webdriver turns the behaviour check red", () => {
  assert.throws(() => checkBehaviour(mutate(SNIPPET, "return w||q||d", "return q||d")), /webdriver/);
});
test("CONTROL: a guard that ignores ?ml_test=1 turns the behaviour check red", () => {
  assert.throws(() => checkBehaviour(mutate(SNIPPET, "return w||q||d", "return w||d")), /ml_test/);
});
test("CONTROL: a guard that ignores umami.disabled turns the behaviour check red", () => {
  assert.throws(() => checkBehaviour(mutate(SNIPPET, "return w||q||d", "return w||q")), /umami\.disabled/);
});
test("CONTROL: a guard that drops everyone turns the behaviour check red (a normal browser must count)", () => {
  assert.throws(() => checkBehaviour(mutate(SNIPPET, "return t()?!1:p", "return !1")), /normal browser/);
});
test("CONTROL: a page without the guard, or with the tag before it, turns the page check red", () => {
  const list = pages();
  const [file, html] = list[0];
  const none = [[file, html.replace(`<script>${SNIPPET}</script>`, "")]];
  assert.throws(() => checkPages([...none, ...list.slice(1)], SNIPPET), /exactly once/);
  const noAttr = [[file, html.replace(' data-before-send="gymboBeforeSend"', "")]];
  assert.throws(() => checkPages([...noAttr, ...list.slice(1)], SNIPPET), /data-before-send/);
  const tag = html.match(TAG_RE)[0];
  const swapped = html.replace(`<script>${SNIPPET}</script>`, "").replace(tag, `${tag}<script>${SNIPPET}</script>`);
  assert.throws(() => checkPages([[file, swapped], ...list.slice(1)], SNIPPET), /before the Umami tag/);
});
