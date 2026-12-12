// gm-inh.7.1: the email-capture contract, checked on source (the component is off by flag, so nothing is live).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const capture = readFileSync(new URL("../src/content/capture.ts", import.meta.url), "utf8");
const comp = readFileSync(new URL("../src/components/EmailCapture.tsx", import.meta.url), "utf8");
const buyer = readFileSync(new URL("../src/content/buyer/pages.ts", import.meta.url), "utf8");

test("buyer slugs: every one is a real buyer page, /pricing/ is not in the list", () => {
  const list = capture.match(/CAPTURE_BUYER_SLUGS = \[([\s\S]*?)\] as const/)[1];
  const slugs = [...list.matchAll(/"([a-z0-9-]+)"/g)].map((m) => m[1]);
  assert.equal(slugs.length, 7);
  assert.ok(!slugs.includes("pricing"));
  for (const s of slugs) assert.match(buyer, new RegExp(`slug: "${s}"`), s);
});

test("consent line A is the approved gg-email-v1 text with hello@getgymbo.com", () => {
  assert.ok(capture.includes("Press Subscribe to get Gymbo product updates and tips by email. To stop, email hello@getgymbo.com and we delete your address. "));
  assert.ok(!capture.includes("damini@"));
});

test("privacy addition B is on /privacy/ with the same address and 180-day retention", () => {
  const priv = readFileSync(new URL("../src/pages/Privacy.tsx", import.meta.url), "utf8");
  assert.match(priv, /<strong>Email updates\.<\/strong>/);
  assert.match(priv, /up to 180 days after you subscribe/);
  assert.match(priv, /mailto:hello@getgymbo\.com/);
});

test("renders nothing without the build flag", () => {
  assert.match(capture, /VITE_EMAIL_CAPTURE === "1"/);
  assert.match(capture, /on && CONSENT_LINE !== null/);
  assert.match(comp, /if \(!captureEnabled\(\)\) return null/);
});

test("approved copy: heading, Subscribe, success, consent version gg-email-v1", () => {
  assert.match(capture, /CAPTURE_LINE = "Get Gymbo updates and new free tools by email"/);
  assert.match(capture, /CAPTURE_BUTTON = "Subscribe"/);
  assert.match(capture, /CAPTURE_SUCCESS = "Done\. We will email you Gymbo updates and tips\."/);
  assert.match(capture, /CONSENT_VERSION = "gg-email-v1"/);
});

test("consent: 'Privacy policy' is a link to /privacy/, no checkbox, nothing pre-ticked", () => {
  assert.match(comp, /<a href="\/privacy\/"[^>]*>Privacy policy<\/a>/);
  assert.ok(!/type="checkbox"|defaultChecked|checked=/.test(comp));
  // the consent line sits between the field row and the error line, i.e. next to the button
  assert.ok(comp.indexOf("id={`${id}-consent`}") > comp.indexOf("{CAPTURE_BUTTON}"));
});

test("posts to /api/waitlist with {email, page, consent_version, source}; the stub endpoint is gone", () => {
  assert.match(comp, /fetch\("\/api\/waitlist"/);
  for (const k of ["email: clean", "page: location.pathname", "consent_version: CONSENT_VERSION", "source: getAttributionSource()"]) {
    assert.ok(comp.includes(k), k);
  }
  assert.ok(!existsSync(new URL("../functions/api/subscribe.js", import.meta.url)));
});

test("subscribe_ok fires once, only after a server ok, with {site, form} and no personal data", () => {
  const fires = [...comp.matchAll(/track\("subscribe_ok", (\{[^}]*\})\)/g)];
  assert.equal(fires.length, 1);
  assert.equal(fires[0][1], '{ site: "getgymbo", form }');
  assert.match(comp, /res\.ok && body && body\.ok === true/);
  assert.ok(comp.indexOf('track("subscribe_ok"') > comp.indexOf("await fetch"));
});

test("copy has no em dash", () => {
  assert.ok(!(capture + comp).includes("—"));
});
