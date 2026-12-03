// gy-ufxgo.11 + gm-1jc.3 (rulings B-D) — controls for the Start free hop (src/lib/signupHref.mjs).
// What these catch: a campaign channel overwritten by the site tuple, search visits merged with direct ones,
// and a name, phone number, e-mail or referral code crossing to the app.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pickTags, signupHref } from "../src/lib/signupHref.mjs";
import { sourceFromReferrer } from "../src/lib/sourceSlug.mjs";

const BASE = readFileSync(new URL("../src/lib/trialAccess.ts", import.meta.url), "utf8").match(/APP_SIGNUP_URL = "([^"]+)"/)[1];
const params = (href) => Object.fromEntries(new URL(href).searchParams);
const hop = (search, referrer) => params(signupHref(BASE, pickTags(search, sourceFromReferrer(referrer, "getgymbo.com"))));
const SITE = { src: "landing", utm_source: "getgymbo", utm_medium: "website", utm_campaign: "launch_dec26" };

test("a known source crosses with its medium and campaign", () => {
  for (const [source, medium, campaign] of [["instagram", "organic_social", "launch_dec26"], ["isb", "email", "launch_dec26"], ["qr", "offline", "cultfit_indiranagar"], ["partner", "partner", "partner_a"]]) {
    assert.deepEqual(hop(`?utm_source=${source}&utm_medium=${medium}&utm_campaign=${campaign}`), { src: "landing", utm_source: source, utm_medium: medium, utm_campaign: campaign });
  }
  assert.deepEqual(hop("?utm_source=isb"), { src: "landing", utm_source: "isb" });
});

test("an unknown source gets the site tuple, whatever the referrer", () => {
  for (const raw of ["priya-sharma", "9876543210", "a@b.com"]) {
    assert.deepEqual(hop(`?utm_source=${encodeURIComponent(raw)}&utm_campaign=x`, "https://google.com/"), SITE, raw);
  }
});

test("unsafe medium and campaign values are dropped", () => {
  assert.deepEqual(hop("?utm_source=isb&utm_medium=a%40b.com&utm_campaign=9876543210"), { src: "landing", utm_source: "isb" });
});

test("no tags: search and social referrers keep their channel; direct and unknown get the site tuple", () => {
  for (const [referrer, source, medium] of [["https://www.google.co.in/", "google", "organic"], ["https://bing.com/", "bing", "organic"], ["https://l.instagram.com/", "instagram", "organic_social"], ["https://m.facebook.com/", "facebook", "organic_social"], ["https://lnkd.in/", "linkedin", "organic_social"]]) {
    assert.deepEqual(hop("", referrer), { src: "landing", utm_source: source, utm_medium: medium, utm_campaign: "launch_dec26" }, referrer);
  }
  for (const referrer of ["", "https://example.com/", "https://getgymbo.com/guide/"]) assert.deepEqual(hop("", referrer), SITE, referrer);
});

test("src is always landing; ref crosses", () => {
  assert.deepEqual(hop("?src=poster"), SITE);
  assert.deepEqual(hop("?ref=abc"), { ...SITE, ref: "abc" });
});

test("a referral forwards source and medium, never the code", () => {
  assert.deepEqual(hop("?utm_source=referral&utm_medium=referral&utm_campaign=priya-jan"), { src: "landing", utm_source: "referral", utm_medium: "referral" });
});
