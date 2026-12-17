// gy-4rlx9l / gy-xndr3x (Search Console, 26 Nov 2026): two indexing fixes that Pages' static files cannot do.
//  1 www.getgymbo.com served a second copy of every page. The www rule in public/_redirects never fired: Pages ignores
//    host rules there. 301 to the apex with the same path and query (308 for other methods, so a POST keeps its body).
//  2 /404 answered 200 (a soft 404 with no canonical). It now answers 404 with noindex; the page itself is unchanged.
// Everything else passes through untouched, including preview hosts (*.pages.dev). public/_routes.json keeps the heavy
// static directories out of this function.
const APEX = "getgymbo.com";

// gm-e0h.1 (compliance gy-2awu9x): /w/, /m/ and /i/ (shared invoice, gm-pnp3) carry a link token in the path and /auth/ carries one in the URL. Cloudflare
// injects its Web Analytics beacon into HTML it is allowed to change, which would send that path to it. `no-transform` is
// Cloudflare's opt-out. Set here, not in public/_headers: _headers does not apply to Function responses (/w/, /m/).
const TOKEN_PATH = /^\/(w|m|i|auth)(\/|$)/;
export const TOKEN_CACHE_CONTROL = "no-store, no-transform";

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === `www.${APEX}`) {
    const { method } = context.request;
    const to = `https://${APEX}${url.pathname}${url.search}`;
    return new Response(null, { status: method === "GET" || method === "HEAD" ? 301 : 308, headers: { Location: to } });
  }
  if (TOKEN_PATH.test(url.pathname)) {
    const res = await context.next();
    const headers = new Headers(res.headers);
    headers.set("Cache-Control", TOKEN_CACHE_CONTROL);
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
  }
  if (url.pathname === "/404") {
    const res = await context.next();
    if (res.status !== 200) return res;
    const headers = new Headers(res.headers);
    headers.set("X-Robots-Tag", "noindex");
    return new Response(res.body, { status: 404, headers });
  }
  return context.next();
}
