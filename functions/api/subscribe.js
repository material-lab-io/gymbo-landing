// Cloudflare Pages Function: POST /api/subscribe (gm-inh.7.1).
//
// 🔴 STUB. The store belongs to the gymbo rig (gy-12atzr, DPDP). Until gymbo pm names the table or endpoint,
// this validates the address with the same shape rule as /api/waitlist and answers {ok:true, stub:true}.
// It stores NOTHING, and the client never fires subscribe_ok on a stub answer. The page only shows the form
// when VITE_EMAIL_CAPTURE=1 AND an approved consent line exists, so this stub cannot be reached by a visitor
// until the real store replaces it. Same answer for any valid address (no known/new difference, gy-rh2rj).
import { looksLikeEmail, normalizeEmail } from "../../src/lib/emailShape.mjs";

const JSON_HEADERS = { "Content-Type": "application/json", "Cache-Control": "no-store" };

export async function onRequestPost({ request }) {
  let body = null;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false }), { status: 400, headers: JSON_HEADERS });
  }
  const email = normalizeEmail(body && body.email);
  if (!looksLikeEmail(email)) {
    return new Response(JSON.stringify({ ok: false }), { status: 400, headers: JSON_HEADERS });
  }
  return new Response(JSON.stringify({ ok: true, stub: true }), { status: 200, headers: JSON_HEADERS });
}

export async function onRequest() {
  return new Response(JSON.stringify({ ok: false }), { status: 405, headers: { ...JSON_HEADERS, Allow: "POST" } });
}
