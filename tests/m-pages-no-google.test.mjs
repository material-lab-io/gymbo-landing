// gm-cz1.21 (compliance setting 3 on gy-rmdtke): Google tags stay off the /m/ pages.
//
// The video takedown form at /m/takedown takes an email address. Once Accept grants ad_user_data,
// Google's tag may send a typed email to Google in hashed form, so it must never run on that form.
// The /m/ pages are rendered by Pages Functions, not by the site bundle, so the consent banner and
// GTM loader never reach them today. These tests render every /m/ response the functions produce
// (form, posted error, media page, unavailable, not found) and fail if any of them names Google's
// tag hosts, the container, gtag or dataLayer, or loads a script at all.
//
// Run: node --test tests/m-pages-no-google.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

const GOOGLE = /googletagmanager|google-analytics|googleadservices|doubleclick|GTM-M9DFKW9H|GTM-5FXQ2X5P|AW-\d+|gtag\(|dataLayer|CookieConsent|gymbo-cookie-consent/i;
const ID = "11111111-2222-3333-4444-555555555555";
const ENV = { MEDIA_BUCKET: "exercise-media" };

/** The finding text if `html` could carry Google's tag, else null. */
export function googleFinding(html) {
  const hit = html.match(GOOGLE);
  if (hit) return `names ${JSON.stringify(hit[0])}`;
  if (/<script\b/i.test(html)) return "loads a <script>";
  return null;
}

const stubFetch = (rows) => {
  globalThis.fetch = async () => new Response(JSON.stringify(rows), { status: 200, headers: { "content-type": "application/json" } });
};

async function render(mod, fn, url, init) {
  const m = await import(mod);
  const res = await m[fn]({ env: ENV, request: new Request(url, init), params: { id: ID } });
  return { status: res.status, html: await res.text() };
}

const CASES = [
  ["/m/takedown form", () => (stubFetch([]), render("../functions/m/takedown.js", "onRequestGet", `https://getgymbo.com/m/takedown?media=${ID}`))],
  ["/m/takedown posted with nothing", () => (stubFetch([]), render("../functions/m/takedown.js", "onRequestPost", "https://getgymbo.com/m/takedown", { method: "POST", body: new FormData() }))],
  ["/m/<id> not found", () => (stubFetch([]), render("../functions/m/[id].js", "onRequestGet", `https://getgymbo.com/m/${ID}`))],
  ["/m/<id> unavailable", () => (stubFetch([{ state: "unavailable" }]), render("../functions/m/[id].js", "onRequestGet", `https://getgymbo.com/m/${ID}`))],
  ["/m/<id> withdrawn", () => (stubFetch([{ state: "withdrawn" }]), render("../functions/m/[id].js", "onRequestGet", `https://getgymbo.com/m/${ID}`))],
];

for (const [name, run] of CASES) {
  test(`${name}: no Google tag, no script`, async () => {
    const { html } = await run();
    assert.ok(html.length > 200, `${name} rendered almost nothing (${html.length} chars): the case did not reach the page`);
    assert.equal(googleFinding(html), null, `GOOGLE-ON-M-PAGE: ${name} ${googleFinding(html)}`);
  });
}

test("the /m/ takedown form is the email form the rule is about", async () => {
  stubFetch([]);
  const { html } = await render("../functions/m/takedown.js", "onRequestGet", "https://getgymbo.com/m/takedown");
  assert.match(html, /type="email"|name="email"/i, "the takedown form no longer asks for an email: re-read compliance setting 3");
});

test("PLANTED CONTROL: a page with the GTM loader or any script goes red", () => {
  assert.match(googleFinding('<head><script async src="https://www.googletagmanager.com/gtm.js?id=GTM-M9DFKW9H"></script></head>') ?? "", /names/);
  assert.match(googleFinding("<script>window.dataLayer=[]</script>") ?? "", /names|script/);
  assert.equal(googleFinding("<script src=/x.js></script>"), "loads a <script>");
  assert.equal(googleFinding("<p>plain page</p>"), null);
});
