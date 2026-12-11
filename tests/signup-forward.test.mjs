// gy-ufxgo.11 — controls for the Start free hop (src/lib/signupHref.mjs).
// What these catch: the visitor's source dropped at the hop (every landing sign-up stored as src=landing with
// utm_* NULL, so Instagram and website are one row again), and the opposite failure, a raw slug-shaped value
// (a name, a phone number, a referral code) carried into the app URL.

import { test } from "node:test";
import assert from "node:assert/strict";
import { FORWARDED_SOURCES, registryRow, signupHref } from "../src/lib/signupHref.mjs";
import { resolveSource } from "../src/lib/sourceSlug.mjs";

const BASE = "https://app.getgymbo.com/signup?src=landing";
const params = (href) => Object.fromEntries(new URL(href).searchParams);

test("an Instagram visit forwards utm_source=instagram and keeps src=landing", () => {
  assert.deepEqual(params(signupHref(BASE, "instagram")), { src: "landing", utm_source: "instagram" });
});

test("a no-signal visit forwards utm_source=unknown", () => {
  const source = resolveSource({ utmSource: null, referrer: "", selfHost: "getgymbo.com" });
  assert.equal(source, "unknown");
  assert.deepEqual(params(signupHref(BASE, source)), { src: "landing", utm_source: "unknown" });
});

test("a visit nobody classified forwards nothing beyond src=landing", () => {
  assert.equal(signupHref(BASE, null), BASE);
  assert.equal(signupHref(BASE, undefined), BASE);
});

test("a referral forwards source and medium referral, never the code", () => {
  const href = signupHref(BASE, resolveSource({ utmSource: "referral" }));
  assert.deepEqual(params(href), { src: "landing", utm_source: "referral", utm_medium: "referral" });
  assert.ok(!href.includes("utm_campaign"), href);
});

test("a raw slug-shaped value is never forwarded: it goes as unknown", () => {
  for (const raw of ["damini-rathi", "9876543210", "summer20", "priya-jan", "getgymbo.com"]) {
    const source = resolveSource({ utmSource: raw });
    const href = signupHref(BASE, source);
    assert.equal(params(href).utm_source, "unknown", `${raw} -> ${href}`);
    assert.ok(!href.includes(source), `${raw} survived into ${href}`);
  }
});

test("every registry source is forwarded by name, and organic search engines resolve into the list", () => {
  for (const s of FORWARDED_SOURCES) assert.equal(params(signupHref(BASE, s)).utm_source, s);
  for (const host of ["google.com", "google.co.in", "bing.com", "duckduckgo.com", "search.yahoo.com", "yandex.com"]) {
    const s = resolveSource({ referrer: `https://${host}/`, selfHost: "getgymbo.com" });
    assert.ok(FORWARDED_SOURCES.has(s), `${host} resolves to ${s}, which the hop would forward as unknown`);
  }
  const ig = resolveSource({ referrer: "android-app://com.instagram.android/", selfHost: "getgymbo.com" });
  assert.equal(params(signupHref(BASE, ig)).utm_source, "instagram");
});

// gm-krg: a complete registry v6 AC2 row (entering by URL) on the current page URL crosses as is; anything else leaves the resolved-source link.
const HEX = "0123456789abcdef0123456789abcdef";
// v6 "Channel links": the four channels that enter by URL tags.
const ROWS = [
  ["instagram", "organic_social", "bio"],
  ["instagram", "direct_message", "founder_outreach"],
  ["directory", "listing", "capterra"],
  ["directory", "listing", "g2"],
  ["referral", "referral", `ref_${HEX}`],
  ["linkedin", "organic_social", "founder_post"],  // v7
  ["google", "cpc", "brand"],                       // v7
  ["google", "cpc", "nonbrand"],                    // v7
];
const qs = (s, m, c) => "?" + new URLSearchParams(Object.entries({ utm_source: s, utm_medium: m, utm_campaign: c }).filter(([, v]) => v !== null && v !== undefined));

test("gm-krg: every complete registry row forwards source, medium and campaign", () => {
  for (const [s, m, c] of ROWS) {
    const want = { src: "landing", utm_source: s, utm_medium: m, utm_campaign: c };
    assert.deepEqual(params(signupHref(BASE, "unknown", qs(s, m, c))), want, `${s}/${m}/${c}`);
    assert.deepEqual(params(signupHref(BASE, null, qs(s, m, c))), want, `${s}/${m}/${c} with no stored source`);
  }
});

test("gm-krg: a raw, off-registry or referrer-only tuple leaves today's link (resolved source only)", () => {
  const offRow = [
    ["damini-rathi", "organic_social", "bio"],        // raw name as source
    ["instagram", "organic_social", "damini-rathi"],  // raw name as campaign
    ["instagram", "social", "bio"],                   // old /ig medium, not a row
    ["instagram", "direct_message", "bio"],           // valid tokens, wrong row
    ["google", "cpc", "x"],                           // paid: only brand / nonbrand are rows (v7)
    ["linkedin", "organic_social", "kaushik"],        // a founder's name is never a campaign (v7 AC3)
    ["linkedin", "social", "founder_post"],           // the /ig mapping is for instagram/social/bio only
    ["instagram", "social", "dm"],
    ["google", "organic", "spring"],                  // organic search carries no campaign
    ["google", "organic", null],                      // organic search is a referrer-only row: a URL claim is not it
    ["duckduckgo", "organic", null],
    ["instagram", "organic_social", "android_referrer"], // referrer-only row (exact Android package), never a URL claim
    ["unknown", "direct_message", "founder_outreach"],
    ["directory", "listing", "producthunt"],          // not an approved listing
    ["referral", "referral", "priya-jan"],            // raw referral code
    ["referral", "referral", `ref_${HEX.toUpperCase()}`],
    ["referral", "referral", `ref_${HEX}0`],
    ["Instagram", "organic_social", "bio"],           // exact match only
    ["instagram", null, null],
  ];
  for (const [s, m, c] of offRow) {
    assert.equal(registryRow(qs(s, m, c)), null, `${s}/${m}/${c}`);
    assert.deepEqual(params(signupHref(BASE, "instagram", qs(s, m, c))), { src: "landing", utm_source: "instagram" }, `${s}/${m}/${c}`);
    assert.equal(signupHref(BASE, null, qs(s, m, c)), BASE, `${s}/${m}/${c} unmeasured`);
  }
});

test("gm-krg: a repeated key, an extra raw ref, or no query is never a row", () => {
  assert.equal(registryRow("?utm_source=directory&utm_source=evil&utm_medium=listing&utm_campaign=g2"), null);
  assert.equal(registryRow("?utm_source=directory&utm_medium=listing&utm_campaign=g2&utm_campaign=capterra"), null);
  const href = signupHref(BASE, "unknown", "?utm_source=directory&utm_medium=listing&utm_campaign=g2&ref=priya-jan&utm_content=x&utm_term=y");
  assert.deepEqual(params(href), { src: "landing", utm_source: "directory", utm_medium: "listing", utm_campaign: "g2" });
  for (const q of ["", null, undefined, "?"]) assert.equal(registryRow(q), null);
});

test("gm-krg / option B: the /ig target instagram/social/bio crosses as the registry row organic_social", () => {
  assert.deepEqual(params(signupHref(BASE, "instagram", "?utm_source=instagram&utm_medium=social&utm_campaign=bio")),
    { src: "landing", utm_source: "instagram", utm_medium: "organic_social", utm_campaign: "bio" });
});

test("gm-krg / v7: ChatGPT by tag and by referrer resolves to chatgpt and forwards chatgpt + ai_answer", () => {
  for (const tag of ["chatgpt.com", "ChatGPT.com", " chatgpt.com "]) assert.equal(resolveSource({ utmSource: tag }), "chatgpt", tag);
  for (const ref of ["https://chatgpt.com/", "https://www.chatgpt.com/c/abc?x=1"]) {
    assert.equal(resolveSource({ referrer: ref, selfHost: "getgymbo.com" }), "chatgpt", ref);
  }
  const want = { src: "landing", utm_source: "chatgpt", utm_medium: "ai_answer" };
  assert.deepEqual(params(signupHref(BASE, resolveSource({ utmSource: "chatgpt.com" }), "?utm_source=chatgpt.com")), want);
  assert.deepEqual(params(signupHref(BASE, resolveSource({ referrer: "https://chatgpt.com/", selfHost: "getgymbo.com" }), "")), want);
  // exact alias only
  for (const ref of ["https://chatgpt.com.evil.test/", "https://notchatgpt.com/", "https://chat.openai.com/"]) {
    assert.equal(resolveSource({ referrer: ref, selfHost: "getgymbo.com" }), "unknown", ref);
  }
  assert.notEqual(resolveSource({ utmSource: "chatgpt.com.evil" }), "chatgpt");
});

test("gm-krg / v7: a bare linkedin tag forwards the source, a full founder_post row forwards all three", () => {
  assert.deepEqual(params(signupHref(BASE, resolveSource({ utmSource: "linkedin" }), "?utm_source=linkedin")), { src: "landing", utm_source: "linkedin" });
  assert.deepEqual(params(signupHref(BASE, "linkedin", "?utm_source=linkedin&utm_medium=organic_social&utm_campaign=founder_post")),
    { src: "landing", utm_source: "linkedin", utm_medium: "organic_social", utm_campaign: "founder_post" });
});

test("gm-krg: the /ig redirect's own target (public/_redirects) forwards all three as the registry row", async () => {
  const { readFileSync } = await import("node:fs");
  const line = readFileSync(new URL("../public/_redirects", import.meta.url), "utf8").split("\n").find((l) => /^\/ig\s/.test(l));
  assert.ok(line, "/ig must exist in public/_redirects");
  const target = new URL(line.split(/\s+/)[1]);
  const source = resolveSource({ utmSource: target.searchParams.get("utm_source") });
  assert.deepEqual(params(signupHref(BASE, source, target.search)),
    { src: "landing", utm_source: "instagram", utm_medium: "organic_social", utm_campaign: "bio" });
});
