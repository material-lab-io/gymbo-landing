// gm-xku: Cloudflare's zone-wide email obfuscation rewrites every address in served HTML to "[email protected]". The
// consent line's hello@ then differed from what React renders, so 11 pages failed to hydrate, and with JavaScript off the
// address was unreadable. email_off is Cloudflare's documented per-region opt-out. The whole prerendered page is one
// run of regions: they sit back to back and never nest (an inner close would end an outer region early). The footer keeps
// its own region (App Review 1.5, tests/support-contact.spec.ts).
const ON = "<!--email_off-->";
const OFF = "<!--/email_off-->";

export function emailOffRoot(body) {
  // Pages that wrote their own markers lose them here: the outer regions already cover those addresses.
  let html = body.replace(/<!--\/?email_off-->/g, "");
  // A page renders at most one <footer>. The comments around it are at element boundaries; React's hydration skips them.
  const open = html.indexOf("<footer");
  const close = html.lastIndexOf("</footer>");
  if (open !== -1 && close !== -1) {
    const end = close + "</footer>".length;
    html = html.slice(0, open) + OFF + ON + html.slice(open, end) + OFF + ON + html.slice(end);
  }
  return `${ON}<div id="root">${html}</div>${OFF}`;
}
