// gm-e0h.1: token pages (/w/, /m/, /i/, /auth/) answer "no-store, no-transform" so Cloudflare does not inject its analytics
// beacon and send the token path to it. Every status, 404s included. Other paths and headers are left alone.
//
// Run: node --test tests/token-pages-no-transform.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { onRequest } from "../functions/_middleware.js";

const run = (path, { status = 200, headers = {}, method = "GET" } = {}) =>
  onRequest({ request: new Request(`https://getgymbo.com${path}`, { method }), next: async () => new Response("<html></html>", { status, headers }) });

for (const path of ["/w/abc", "/w/abc/", "/w/x/y", "/m/abc", "/m/takedown", "/i/abc", "/i/abc/", "/i/x/y", "/auth/callback/", "/auth/callback", "/auth", "/auth/nope"]) {
  for (const status of [200, 404]) {
    test(`${path} ${status}: no-store, no-transform, other headers kept`, async () => {
      const res = await run(path, { status, headers: { "cache-control": "public, max-age=0, must-revalidate", "x-robots-tag": "noindex", "content-type": "text/html" } });
      assert.equal(res.status, status);
      assert.equal(res.headers.get("cache-control"), "no-store, no-transform");
      assert.equal(res.headers.get("x-robots-tag"), "noindex");
      assert.equal(res.headers.get("content-type"), "text/html");
      assert.equal(await res.text(), "<html></html>");
    });
  }
}

test("a redirect on a token path keeps its Location", async () => {
  const res = await run("/w/abc", { status: 303, headers: { location: "/w/abc" }, method: "POST" });
  assert.equal(res.status, 303);
  assert.equal(res.headers.get("location"), "/w/abc");
});

for (const path of ["/", "/privacy/", "/webinar", "/music", "/authors", "/tools/invoice-generator/", "/invoice", "/invoices/abc", "/icons/x.svg", "/i"]) {
  test(`PLANTED CONTROL ${path}: cache-control untouched`, async () => {
    const res = await run(path, { headers: { "cache-control": "public, max-age=60" } });
    assert.equal(res.headers.get("cache-control"), "public, max-age=60");
  });
}

test("Pages routes every token path through the middleware", async () => {
  const { readFileSync } = await import("node:fs");
  const routes = JSON.parse(readFileSync("public/_routes.json", "utf8"));
  assert.ok(routes.include.includes("/*"));
  assert.deepEqual(routes.exclude.filter((r) => /^\/(w|m|i|auth)(\/|$)/.test(r)), []);
});
