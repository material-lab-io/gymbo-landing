// gcf-cl9g4: pins scripts/ci-plan.mjs from both sides. A deny-list that is too wide skips a gate that would have
// failed; too narrow wastes runner time. Each NON_GATED root must be provably unread, and every gated class must stay heavy.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { isHeavy, NON_GATED, tagOnly, isVerificationMeta } from "../scripts/ci-plan.mjs";

test("non-gated-only change sets are light", () => {
  assert.equal(isHeavy(["evidence/gy-1/a.png", "docs/design/x.md", "review-artifacts/r/y.json", "TOPOLOGY.md"]), false);
});

test("any gated path makes the whole PR heavy", () => {
  for (const f of ["src/App.tsx", "functions/w/_x.js", "public/pricing.md", "index.html", "guide/index.html", "blog/a/index.html",
    "scripts/x.mjs", "tests/a.test.mjs", ".github/workflows/deploy.yml", "package.json", "package-lock.json", "vite.config.ts",
    "README.md", "docs/copy/claim-truth-pass-1.md", "docs/GYMBO-CANONICAL-STRINGS.json", "ops/utm-vocabulary.md",
    "research/state-of-indias-independent-trainers-2026/index.html", "supabase/migrations/1.sql", "brand-new-dir/file.txt"]) {
    assert.equal(isHeavy([f]), true, f);
    assert.equal(isHeavy(["evidence/a.png", f]), true, `mixed with ${f}`);
  }
});

test("an empty change set fails open", () => assert.equal(isHeavy([]), true));

// Planted control: a deny-list entry that a gate DOES read must be caught by the scan below.
function readersOf(entries, files) {
  const reads = [];
  for (const [f, src] of files) {
    for (const g of entries) {
      if (g.endsWith("/**")) {
        if (new RegExp(`["'\`/]${g.slice(0, -3)}/`).test(src)) reads.push(`${f} -> ${g}`);
      } else if (src.includes(`"${g}"`) || src.includes(`'${g}'`)) reads.push(`${f} -> ${g}`);
    }
  }
  return reads;
}

test("the reader scan catches a planted read", () => {
  assert.deepEqual(readersOf(["docs/design/**"], [["scripts/x.mjs", 'readFileSync("docs/design/a.md")']]), ["scripts/x.mjs -> docs/design/**"]);
});

test("no script, test, source or config reads a non-gated path", () => {
  const roots = ["scripts", "tests", "src", "functions", "playwright.config.ts", "playwright.journey.config.ts", "vite.config.ts", "package.json"];
  const self = /ci-plan(\.test)?\.mjs$/;
  // writers and by-name skippers, not readers: capture scripts write evidence/, the two scanners list it in a SKIP set
  // forge-tokens-paths.test.mjs uses "evidence/x.png" only as an unrelated-path fixture for its own filter
  const exempt = /capture-|check-focus-visible|check-no-one-tap|signup-event-semantics|forge-tokens-paths/;
  const files = [];
  const walk = (p) => {
    const s = statSync(p);
    if (s.isDirectory()) readdirSync(p).forEach((n) => walk(join(p, n)));
    else if (/\.(m?js|ts|tsx|sh|json)$/.test(p) && !self.test(p) && !exempt.test(p)) files.push([p, readFileSync(p, "utf8")]);
  };
  for (const r of roots) { try { walk(r); } catch (e) { if (e.code !== "ENOENT") throw e; } }
  assert.deepEqual(readersOf(NON_GATED, files), [], "a gate reads a path the planner treats as skippable");
});

// gm-v0t: the tag-only fast path. The shape below is the real #407 diff (cac20cd); every negative changes ONE thing.
const META = '    <meta name="business-profile-verification" content="8XKISv_nzi8i1-k_fGpXXVsrm6NiwViBemXSKmj9hAQ">';
const ROW = '      ["metadata business-profile-verification","8XKISv_nzi8i1-k_fGpXXVsrm6NiwViBemXSKmj9hAQ","observed"],';
const HEAD_HTML = ["<!doctype html>", "<html>", "  <head>", "    <title>x</title>", META, "  </head>", "  <body></body>", "</html>"].join("\n");
const fileDiff = (path, start, lines, header = []) =>
  [`diff --git a/${path} b/${path}`, "index 1111111..2222222 100644", ...header, `--- a/${path}`, `+++ b/${path}`,
    `@@ -${start - 1},0 +${start},${lines.length} @@`, ...lines].join("\n");
const page = (lines = ["+" + META], start = 5, header) => fileDiff("index.html", start, lines, header);
const base = (lines = ["+" + ROW]) => fileDiff("copy-baseline.json", 84, lines);
const plan = (files, patch, html = HEAD_HTML) => tagOnly(files, patch, () => html);
const BOTH = ["index.html", "copy-baseline.json"];

test("gm-v0t CONTROL: the real #407 shape (meta in <head> + its baseline row) is fast", () => {
  assert.equal(plan(BOTH, page() + "\n" + base()).fast, true);
});

test("gm-v0t: removing a verification tag with its row is fast too", () => {
  assert.equal(plan(BOTH, page(["-" + META]) + "\n" + base(["-" + ROW]), HEAD_HTML.replace(META + "\n", "")).fast, true);
});

test("gm-v0t: only verification names qualify", () => {
  for (const name of ["google-site-verification", "msvalidate.01", "p:domain_verify", "facebook-domain-verification", "yandex-verification"]) {
    assert.equal(isVerificationMeta(`<meta name="${name}" content="abc123">`), true, name);
  }
  for (const line of ['<meta name="robots" content="noindex">', '<meta name="viewport" content="width=1">', '<meta name="referrer" content="unsafe-url">',
    '<meta http-equiv="refresh" content="0;url=https://evil.example">', '<meta name="google-site-verification" content="x"><script>alert(1)</script>',
    '<meta name="google-site-verification" content="a b">', '<meta property="google-site-verification" content="abc">', '<script src="https://x.example/a.js"></script>']) {
    assert.equal(isVerificationMeta(line), false, line);
  }
});

test("gm-v0t NEGATIVES: anything beyond the tag goes to the full gate", () => {
  const robots = '    <meta name="robots" content="noindex">';
  const bodyHtml = HEAD_HTML.replace(META + "\n", "").replace("  <body></body>", "  <body></body>\n" + META);
  const cases = {
    "a non-verification meta": [BOTH, page(["+" + robots]) + "\n" + base(['+      ["metadata robots","noindex","observed"],'])],
    "a second, non-meta line on the page": [BOTH, page(["+" + META, "+    <script>x()</script>"]) + "\n" + base()],
    "a meta below </head>": [BOTH, page(["+" + META], 7) + "\n" + base(), bodyHtml],
    "no baseline row": [["index.html"], page()],
    "a baseline row with other content": [BOTH, page() + "\n" + base(['+      ["metadata business-profile-verification","OTHER","observed"],'])],
    "an extra baseline row": [BOTH, page() + "\n" + base(["+" + ROW, '+      ["metadata description","Free forever","observed"],'])],
    "a third file": [[...BOTH, "src/App.tsx"], page() + "\n" + base() + "\n" + fileDiff("src/App.tsx", 1, ["+x"])],
    "a baseline change alone": [["copy-baseline.json"], base()],
    "a meta on another page": [["pricing/index.html", "copy-baseline.json"], fileDiff("pricing/index.html", 5, ["+" + META]) + "\n" + base()],
    "a file mode change": [BOTH, page(["+" + META], 5, ["old mode 100644", "new mode 100755"]) + "\n" + base()],
    "a patch that does not cover a changed file": [BOTH, page()],
    "an unreadable head": [BOTH, page() + "\n" + base(), null],
  };
  for (const [what, [files, patch, html = HEAD_HTML]] of Object.entries(cases)) {
    const r = plan(files, patch, html);
    assert.equal(r.fast, false, `${what} must not be fast (${r.reason})`);
  }
});
