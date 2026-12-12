// gm-inh.7.1: the email-capture contract, checked on source and on the stub endpoint.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestPost, onRequest } from "../functions/api/subscribe.js";

const capture = readFileSync(new URL("../src/content/capture.ts", import.meta.url), "utf8");
const comp = readFileSync(new URL("../src/components/EmailCapture.tsx", import.meta.url), "utf8");
const buyer = readFileSync(new URL("../src/content/buyer/pages.ts", import.meta.url), "utf8");

const post = (body) => onRequestPost({ request: new Request("https://x/api/subscribe", { method: "POST", body: typeof body === "string" ? body : JSON.stringify(body) }) });

test("buyer slugs: every one is a real buyer page, /pricing/ is not in the list", () => {
  const list = capture.match(/CAPTURE_BUYER_SLUGS = \[([\s\S]*?)\] as const/)[1];
  const slugs = [...list.matchAll(/"([a-z0-9-]+)"/g)].map((m) => m[1]);
  assert.equal(slugs.length, 7);
  assert.ok(!slugs.includes("pricing"));
  for (const s of slugs) assert.match(buyer, new RegExp(`slug: "${s}"`), s);
});

test("renders nothing without an approved consent line and the build flag", () => {
  assert.match(capture, /CONSENT_LINE: string \| null = (null|")/);
  assert.match(capture, /VITE_EMAIL_CAPTURE === "1"/);
  assert.match(capture, /CONSENT_LINE !== null && CONSENT_VERSION !== null/);
  assert.match(comp, /if \(!captureEnabled\(\)\) return null/);
});

test("subscribe_ok fires only after a server ok, never on a stub, carries no personal data", () => {
  const fires = [...comp.matchAll(/track\("subscribe_ok", (\{[^}]*\})\)/g)];
  assert.equal(fires.length, 1);
  assert.equal(fires[0][1], '{ site: "getgymbo", form }');
  assert.match(comp, /res\.ok && body && body\.ok === true/);
  assert.match(comp, /if \(body\.stub !== true\) track\("subscribe_ok"/);
  assert.ok(comp.indexOf('track("subscribe_ok"') > comp.indexOf("await fetch"));
});

test("copy has no em dash and keeps pm's one-line ask", () => {
  assert.ok(!(capture + comp).includes("—"));
  assert.match(capture, /Get new free trainer tools by email/);
});

test("stub endpoint: valid address ok+stub, same answer for any valid address, bad input 400, other methods 405", async () => {
  const a = await post({ email: "a@example.com" });
  const b = await post({ email: "someone.else@example.co.in" });
  assert.equal(a.status, 200);
  assert.deepEqual(await a.json(), { ok: true, stub: true });
  assert.deepEqual(await b.json(), { ok: true, stub: true });
  assert.equal((await post({ email: "a@b" })).status, 400);
  assert.equal((await post({})).status, 400);
  assert.equal((await post("not json")).status, 400);
  const m = await onRequest();
  assert.equal(m.status, 405);
  assert.equal(m.headers.get("Allow"), "POST");
});
