// gm-31d5 (security review gm-705.11) — POST /api/waitlist refuses a script before it reaches the database.
// Every refusal case below FAILS on main (main answers 200 to all of them) and there is a positive control that
// passes on both, so a green here is not a handler that refuses everything.
//
// Run: node --test tests/waitlist-guard.test.mjs
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { onRequestPost } from "../functions/api/waitlist.js";
import { _resetForTests, LIMITS, MIN_FILL_MS } from "../functions/api/_waitlist_guard.js";

const ORIGIN = "https://getgymbo.com";
const GOOD = { email: "a@example.com", ft: 5000, hp: "" };
beforeEach(() => _resetForTests());

// Returns { status, body, rpcCalls }. headers override the defaults; pass origin:null to send none.
async function post(body, { origin = ORIGIN, ip = "203.0.113.7", url = `${ORIGIN}/api/waitlist` } = {}) {
  let rpcCalls = 0;
  const real = globalThis.fetch;
  globalThis.fetch = async () => {
    rpcCalls++;
    return Response.json("00000000-0000-4000-8000-000000000000");
  };
  try {
    const headers = {};
    if (origin) headers.Origin = origin;
    if (ip) headers["CF-Connecting-IP"] = ip;
    // A plain Headers object, not `new Request`: the Fetch spec lists Origin as a forbidden header name and a
    // Request may drop it. Cloudflare passes the real header, and the handler only calls .headers.get and .json.
    const request = { url, method: "POST", headers: new Headers(headers), json: async () => JSON.parse(JSON.stringify(body)) };
    const res = await onRequestPost({ request, env: {}, waitUntil: () => {} });
    return { status: res.status, body: await res.json().catch(() => null), rpcCalls };
  } finally {
    globalThis.fetch = real;
  }
}

test("POSITIVE CONTROL: a same-origin post with a filled-in form and no honeypot signs up", async () => {
  const r = await post(GOOD);
  assert.equal(r.status, 200);
  assert.deepEqual(r.body, { ok: true });
  assert.equal(r.rpcCalls, 1);
});

test("POSITIVE CONTROL: a preview host posting to itself is the same origin", async () => {
  const r = await post(GOOD, { origin: "https://abc123.gymbo-landing.pages.dev", url: "https://abc123.gymbo-landing.pages.dev/api/waitlist" });
  assert.equal(r.status, 200);
});

test("Origin: a foreign origin is refused 403 and never reaches the database", async () => {
  const r = await post(GOOD, { origin: "https://evil.example" });
  assert.equal(r.status, 403);
  assert.equal(r.rpcCalls, 0);
});

test("Origin: a post with no Origin (a script) is refused 403", async () => {
  const r = await post(GOOD, { origin: null });
  assert.equal(r.status, 403);
  assert.equal(r.rpcCalls, 0);
});

test("Origin: a look-alike host that merely starts with ours is refused", async () => {
  const r = await post(GOOD, { origin: "https://getgymbo.com.evil.example" });
  assert.equal(r.status, 403);
});

test("honeypot: a filled hidden field is refused 400, not accepted silently", async () => {
  const r = await post({ ...GOOD, hp: "http://spam.example" });
  assert.equal(r.status, 400);
  assert.notDeepEqual(r.body, { ok: true });
  assert.equal(r.rpcCalls, 0);
});

test("fill time: a post with no ft, a string ft, or an ft under the minimum is refused 400", async () => {
  for (const ft of [undefined, "5000", null, NaN, 0, MIN_FILL_MS - 1]) {
    const body = { email: "a@example.com", hp: "" };
    if (ft !== undefined) body.ft = ft;
    const r = await post(body);
    assert.equal(r.status, 400, `ft=${String(ft)}`);
    assert.equal(r.rpcCalls, 0, `ft=${String(ft)}`);
  }
});

test("fill time: exactly the minimum is accepted (a real person is not refused at the edge)", async () => {
  const r = await post({ ...GOOD, ft: MIN_FILL_MS });
  assert.equal(r.status, 200);
});

test("a refusal body is the plain error, never the success body", async () => {
  for (const r of [await post(GOOD, { origin: null }), await post({ ...GOOD, hp: "x" }), await post({ email: "a@example.com" })]) {
    assert.ok(r.status >= 400 && r.status < 500);
    assert.equal(r.body?.ok, undefined);
    assert.equal(typeof r.body?.error, "string");
  }
});

test("rate limit: the 9th post from one address in the window gets 429, a different address is unaffected", async () => {
  for (let i = 0; i < 8; i++) assert.equal((await post(GOOD)).status, 200, `post ${i + 1}`);
  const ninth = await post(GOOD);
  assert.equal(ninth.status, 429);
  assert.equal(ninth.rpcCalls, 0);
  assert.equal((await post(GOOD, { ip: "198.51.100.9" })).status, 200);
});

test("rate limit: no address (no CF-Connecting-IP) fails open on the key, not on the visitor", async () => {
  for (let i = 0; i < 12; i++) assert.equal((await post(GOOD, { ip: null })).status, 200);
});

test("rate limit keeps no raw address: the limiter module holds no IP string in anything it exports or logs", async () => {
  const logged = [];
  const realLog = console.log, realErr = console.error, realWarn = console.warn;
  console.log = console.error = console.warn = (...a) => logged.push(a.join(" "));
  try {
    for (let i = 0; i < 10; i++) await post(GOOD, { ip: "203.0.113.77" });
  } finally {
    console.log = realLog; console.error = realErr; console.warn = realWarn;
  }
  assert.ok(!logged.join("\n").includes("203.0.113.77"), "the address was logged");
  const src = (await import("node:fs")).readFileSync(new URL("../functions/api/_waitlist_guard.js", import.meta.url), "utf8");
  assert.match(src, /crypto\.subtle\.digest\("SHA-256"/, "the key is a salted hash");
  assert.doesNotMatch(src, /hits\.set\(ip|hits\.get\(ip|console\./, "the raw address is never the map key and nothing logs");
});

test("length caps: each free-text field one over its cap is refused 400 before the RPC", async () => {
  for (const [field, max] of Object.entries(LIMITS)) {
    const over = "x".repeat(max + 1);
    const r = await post({ ...GOOD, [field]: field === "email" ? `${"x".repeat(max)}@example.com` : over });
    assert.equal(r.status, 400, field);
    assert.deepEqual(r.body, { error: "invalid waitlist entry" }, field);
    assert.equal(r.rpcCalls, 0, field);
  }
});

test("length caps: a field exactly at its cap passes (name and page)", async () => {
  const r = await post({ ...GOOD, name: "n".repeat(LIMITS.name), page: "/" + "p".repeat(LIMITS.page - 1) });
  assert.equal(r.status, 200);
});

// The two forms must actually send what the handler now requires; a handler-only test is green while every real
// sign-up is refused 400. Source reads, so no browser is needed (the e2e shards are near budget).
import { readFileSync } from "node:fs";
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("both forms send hp + ft and render the hidden field", () => {
  for (const file of ["src/components/WaitlistForm.tsx", "src/components/EmailCapture.tsx"]) {
    const src = read(file);
    assert.match(src, /useFormGuard\(\)/, `${file} calls the hook`);
    assert.match(src, /\.\.\.guard\.signals\(\)/, `${file} puts hp + ft in the body`);
    assert.match(src, /\{guard\.field\}/, `${file} renders the hidden field`);
  }
});

test("the hidden field is not autofillable, not tabbable, hidden from screen readers and not display:none", () => {
  const src = read("src/lib/useFormGuard.tsx");
  assert.match(src, /name="hp_note"/);
  assert.match(src, /autoComplete="off"/);
  assert.match(src, /tabIndex=\{-1\}/);
  assert.match(src, /aria-hidden="true"/);
  assert.doesNotMatch(src, /display:\s*["']?none|type="hidden"/, "a bot skips display:none and type=hidden");
});
