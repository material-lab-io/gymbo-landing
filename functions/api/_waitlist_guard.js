// gm-31d5 (security review gm-705.11) — what POST /api/waitlist checks BEFORE it calls the database.
//
// No Turnstile (pm ruling, 15 Dec: it needs a Cloudflare widget + secret and puts a third party on /privacy). The
// checks, in this order, each a plain 4xx. A real visitor always sees the form's normal error text, never a
// silent success: the form treats any non-2xx it does not recognise as "failed" and keeps the mailto fallback.
//
//   1 Origin     the browser sends Origin on every fetch POST. It must be this site's own origin. A script that
//                sends none, or a foreign one, is refused 403.
//   2 Rate       per visitor, in memory only (see below), 429.
//   3 Honeypot   a field no person sees (`hp`). Filled = a bot, 400.
//   4 Fill time  `ft` = ms from the form appearing to the submit. Missing or under MIN_FILL_MS = a script, 400.
//   5 Lengths    caps on every free-text field before the RPC, 400 with the existing visitor-error body.
//
// 🔴 THE LIMITER KEEPS NO IP. The key is SHA-256(per-isolate random salt + CF-Connecting-IP). The salt exists only in
// this isolate's memory and is never logged, so the hash cannot be turned back into an address or matched across
// isolates or restarts. Entries hold only that hash and timestamps inside the window, then are dropped. Nothing is
// written to a log, a database or a header. It is PER-ISOLATE (a spread-out attacker is slowed, not stopped); a
// global limit needs a KV namespace or Cloudflare's rate-limiting binding (follow-up, not claimed here).

export const MIN_FILL_MS = 1000;
export const LIMITS = { name: 100, email: 254, phone: 32, page: 200, consent_version: 64 };
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 8;
const MAX_TRACKED_KEYS = 5_000;

const salt = crypto.getRandomValues(new Uint8Array(16));
const hits = new Map(); // salted hash -> timestamps (ms) inside the window

async function keyOf(ip) {
  const data = new Uint8Array([...salt, ...new TextEncoder().encode(ip)]);
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", data));
  return Array.from(digest, (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function isRateLimited(ip, now = Date.now()) {
  // No address (a test harness, an odd proxy path): fail open on the key, not on the visitor.
  if (!ip) return false;
  const key = await keyOf(ip);
  let arr = hits.get(key);
  if (!arr) {
    if (hits.size >= MAX_TRACKED_KEYS) {
      const oldest = hits.keys().next().value;
      if (oldest !== undefined) hits.delete(oldest);
    }
    arr = [];
    hits.set(key, arr);
  }
  const cutoff = now - WINDOW_MS;
  while (arr.length && arr[0] <= cutoff) arr.shift();
  if (arr.length >= MAX_PER_WINDOW) return true;
  arr.push(now);
  return false;
}

// Test-only: a fresh isolate shares nothing with another.
export function _resetForTests() {
  hits.clear();
}

export function sameOrigin(request) {
  const origin = request?.headers?.get?.("Origin");
  if (!origin) return false;
  try {
    return origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

// Checks that need the parsed body. Returns a Response-init-ish {status, error} or null.
export function checkBody(body) {
  if (typeof body.hp === "string" ? body.hp !== "" : body.hp != null && body.hp !== false) {
    return { status: 400, error: "refused" };
  }
  const ft = body.ft;
  if (typeof ft !== "number" || !Number.isFinite(ft) || ft < MIN_FILL_MS) {
    return { status: 400, error: "refused" };
  }
  for (const [field, max] of Object.entries(LIMITS)) {
    if (String(body[field] ?? "").trim().length > max) {
      return { status: 400, error: "invalid waitlist entry" };
    }
  }
  return null;
}
