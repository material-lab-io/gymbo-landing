// gm-xku: every address in a prerendered page sits inside a Cloudflare email_off region, and regions never nest.
// Run: node --test tests/email-off.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { emailOffRoot } from "../scripts/email-off.mjs";

/** Text left after removing every email_off region; throws if regions nest or do not pair. */
function outside(html) {
  let depth = 0, out = "";
  for (const part of html.split(/(<!--\/?email_off-->)/)) {
    if (part === "<!--email_off-->") { assert.equal(depth, 0, "nested email_off"); depth = 1; }
    else if (part === "<!--/email_off-->") { assert.equal(depth, 1, "close without open"); depth = 0; }
    else if (depth === 0) out += part;
  }
  assert.equal(depth, 0, "region left open");
  return out;
}

const page = '<div><p id="c">To stop, email hello@getgymbo.com and we delete it.</p><p><!--email_off--><a href="mailto:a@b.co">a@b.co</a><!--/email_off--> x@y.co</p><footer><a href="mailto:s@b.co">s@b.co</a></footer><p>t@b.co</p></div>';

test("no address is left outside a region, inline markers do not nest, the footer keeps its own", () => {
  const html = emailOffRoot(page);
  assert.doesNotMatch(outside(html), /@/);
  assert.match(html, /<!--email_off--><footer>/);
  assert.match(html, /<\/footer><!--\/email_off-->/);
});

test("a page without a footer is one region", () => {
  assert.equal(emailOffRoot("<p>hello@getgymbo.com</p>"), '<!--email_off--><div id="root"><p>hello@getgymbo.com</p></div><!--/email_off-->');
});

test("a $ in the page survives", () => {
  assert.ok(emailOffRoot("<p>$& $1</p>").includes("<p>$& $1</p>"));
});

test("PLANTED CONTROL: the old footer-only wrap leaves the consent line outside", () => {
  assert.match(outside(page.replace("<footer>", "<!--email_off--><footer>").replace("</footer>", "</footer><!--/email_off-->").replace(/<!--email_off--><a[^]*?<!--\/email_off-->/, "")), /hello@/);
});
