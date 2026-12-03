// gy-ufxgo.11 + gm-1jc.3 R2 — controls for the Start free hop (src/lib/signupHref.mjs).
// What these catch: the visit's own channel overwritten by the site tuple (Instagram and website become one row),
// the site tuple missing when the visit had no tag, and a phone number, e-mail or referral code crossing to the app.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pickTags, signupHref } from "../src/lib/signupHref.mjs";

const BASE = readFileSync(new URL("../src/lib/trialAccess.ts", import.meta.url), "utf8").match(/APP_SIGNUP_URL = "([^"]+)"/)[1];
const params = (href) => Object.fromEntries(new URL(href).searchParams);
const hop = (search) => params(signupHref(BASE, pickTags(search)));
const SITE = { src: "landing", utm_source: "getgymbo", utm_medium: "website", utm_campaign: "launch_dec26" };

test("a visit with its own tags forwards them unchanged, not the site tuple", () => {
  for (const [source, medium, campaign] of [["instagram", "organic_social", "launch_dec26"], ["isb", "email", "launch_dec26"], ["qr", "offline", "cultfit_indiranagar"]]) {
    assert.deepEqual(hop(`?utm_source=${source}&utm_medium=${medium}&utm_campaign=${campaign}`), { src: "landing", utm_source: source, utm_medium: medium, utm_campaign: campaign });
  }
  assert.deepEqual(hop("?utm_source=linkedin"), { src: "landing", utm_source: "linkedin" });
  assert.deepEqual(hop("?ref=abc"), { src: "landing", ref: "abc" });
  assert.deepEqual(hop("?src=poster"), { src: "poster" });
});

test("a visit with no tag gets the site tuple", () => {
  for (const search of ["", "?foo=1", "?utm_source="]) assert.deepEqual(hop(search), SITE);
  assert.deepEqual(params(signupHref(BASE, null)), SITE);
});

test("a referral forwards source and medium, never the code", () => {
  assert.deepEqual(hop("?utm_source=referral&utm_medium=referral&utm_campaign=priya-jan"), { src: "landing", utm_source: "referral", utm_medium: "referral" });
});

test("phone numbers, e-mail addresses and free text never cross", () => {
  for (const raw of ["9876543210", "a@b.com", "priya sharma", "x".repeat(65)]) {
    assert.deepEqual(hop(`?utm_source=${encodeURIComponent(raw)}`), SITE, raw);
  }
});
