#!/usr/bin/env node
// gcf-cl9g4 (CI-diet path filters). Decides whether a pull request can reach any gate in deploy.yml / web-audit.yml.
// Two modes, both printing `heavy=true|false` (and `fast=true|false` in the second):
//   1. stdin: changed file paths, one per line.   git diff --name-only origin/main...HEAD | node scripts/ci-plan.mjs
//   2. --base <sha> --head <sha>: reads the change set AND the patch from git, adds the gm-v0t tag-only class.
//
// FAIL-OPEN BY CONSTRUCTION: this is a deny-list of paths that NO gate reads. Anything not listed (a new top-level
// directory, a renamed script, an empty change set) is heavy. An allow-list would fail closed to skipping, which for
// the required `deploy` check means a green that tested nothing.
// tests/ci-plan.test.mjs proves each NON_GATED root is unread and every gated class stays heavy.
//
// gm-v0t TAG-ONLY FAST PATH (Kaushik 11 Dec: "for things like a tag... skip all the CI"). fast=true only when EVERY
// changed line is a site-verification tag: a `<meta name="...verif..." content="...">` line inside <head> of the
// homepage index.html, plus the matching `["metadata <name>","<content>","observed"],` row in copy-baseline.json
// (the copy gate reads every meta content, so the row must travel with the tag). Any other line or file, a rename,
// deletion, mode change, binary, a meta and baseline row that do not pair up, or a git error => fast=false (the
// normal gates). The guard reads the patch, not the file names, so a tag-only PR cannot carry anything else past it.
// Static verification FILES (google<hex>.html etc.) are not covered: each needs a new baseline route block.
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

// Verified unread by every gate: check-no-one-tap and signup-event-semantics skip evidence/ and review-artifacts/ by name,
// docs/design/ is prose only, and the other entries are not imported by the build or any test.
export const NON_GATED = ["evidence/**", "review-artifacts/**", "docs/design/**", "TOPOLOGY.md", "schema.sql", "LICENSE"];

const globToRe = (g) => new RegExp(`^${g.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*\*/g, "\u0000").replace(/\*/g, "[^/]*").replace(/\u0000/g, ".*")}$`);
const NON_GATED_RE = NON_GATED.map(globToRe);

/** True when at least one changed path can reach a gate; an empty change set is heavy (could not look). */
export function isHeavy(files) {
  const changed = files.map((f) => f.trim()).filter(Boolean);
  if (changed.length === 0) return true;
  return changed.some((f) => !NON_GATED_RE.some((re) => re.test(f)));
}

// The homepage only: a meta on any other page is a normal change.
export const TAG_PAGE = "index.html";
export const BASELINE = "copy-baseline.json";
// One verification meta per line, exactly this shape. The name must be a verification name: robots, viewport,
// referrer, http-equiv (refresh, CSP) and the like change behaviour and never qualify.
const META_LINE = /^\s*<meta name="([\w.:-]{1,64})" content="([\w.:=+\/-]{1,200})"\s*\/?>\s*$/;
const BASELINE_LINE = /^\s*\["metadata ([\w.:-]{1,64})","([\w.:=+\/-]{1,200})","observed"\],?\s*$/;
const VERIFICATION_NAME = /verif|^msvalidate\.01$|^p:domain_verify$/i;

const verificationPair = (re, line) => {
  const m = re.exec(line);
  return m && VERIFICATION_NAME.test(m[1]) ? `${m[1]}\u0000${m[2]}` : null;
};
export const isVerificationMeta = (line) => verificationPair(META_LINE, line) !== null;

/** Splits `git diff --unified=0` output into { path, oldPath, header[], hunks: [{ newStart, lines[] }] } per file. */
export function parsePatch(patch) {
  const out = [];
  let cur = null, hunk = null;
  for (const line of patch.split("\n")) {
    const d = /^diff --git a\/(.+) b\/(.+)$/.exec(line);
    if (d) { cur = { path: d[2], oldPath: d[1], header: [], hunks: [] }; out.push(cur); hunk = null; continue; }
    if (!cur) continue;
    const h = /^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(line);
    if (h) { hunk = { newStart: Number(h[1]), lines: [] }; cur.hunks.push(hunk); continue; }
    if (!hunk) { cur.header.push(line); continue; }
    if (line.startsWith("+") || line.startsWith("-")) hunk.lines.push(line);
  }
  return out;
}

const sortedPairs = (lines, sign, re) => lines.filter((l) => l.startsWith(sign)).map((l) => verificationPair(re, l.slice(1))).sort();

/**
 * gm-v0t: true only when the whole change is site-verification tags. `files` = changed paths, `patch` = unified=0
 * diff of those paths, `headText(path)` = the file's content at the head commit (used to place a meta inside <head>).
 * Returns { fast, reason } so a refusal names its cause in the CI log.
 */
export function tagOnly(files, patch, headText) {
  const changed = files.map((f) => f.trim()).filter(Boolean);
  if (!changed.includes(TAG_PAGE)) return { fast: false, reason: "index.html unchanged" };
  for (const f of changed) if (f !== TAG_PAGE && f !== BASELINE) return { fast: false, reason: `${f} is not a tag-only path` };
  const parsed = parsePatch(patch);
  if (parsed.length !== changed.length || !parsed.every((p) => changed.includes(p.path))) return { fast: false, reason: "patch does not match the change set" };
  const byPath = {};
  for (const p of parsed) {
    if (p.oldPath !== p.path) return { fast: false, reason: `rename ${p.oldPath} -> ${p.path}` };
    if (p.header.some((l) => /^(new file|deleted file|old mode|new mode|similarity|rename|copy |Binary files)/.test(l))) return { fast: false, reason: `${p.path}: new, deleted, mode, rename or binary change` };
    byPath[p.path] = p.hunks.flatMap((h) => h.lines);
    if (byPath[p.path].length === 0) return { fast: false, reason: `${p.path}: no line changes` };
  }
  const page = byPath[TAG_PAGE];
  const badMeta = page.find((l) => !isVerificationMeta(l.slice(1)));
  if (badMeta !== undefined) return { fast: false, reason: `index.html line is not a verification meta: ${badMeta.slice(0, 120)}` };
  const text = headText(TAG_PAGE);
  if (typeof text !== "string") return { fast: false, reason: "could not read index.html at head" };
  const headEnd = text.split("\n").findIndex((l) => /<\/head>/i.test(l)) + 1;   // 1-based line of </head>; 0 = none
  for (const h of parsed.find((p) => p.path === TAG_PAGE).hunks) {
    const added = h.lines.filter((l) => l.startsWith("+")).length;
    if (added > 0 && (headEnd === 0 || h.newStart + added - 1 >= headEnd)) return { fast: false, reason: "index.html meta is not inside <head>" };
  }
  const base = byPath[BASELINE] || [];
  const badRow = base.find((l) => verificationPair(BASELINE_LINE, l.slice(1)) === null);
  if (badRow !== undefined) return { fast: false, reason: `copy-baseline.json line is not a verification metadata row: ${badRow.slice(0, 120)}` };
  for (const sign of ["+", "-"]) {
    if (JSON.stringify(sortedPairs(page, sign, META_LINE)) !== JSON.stringify(sortedPairs(base, sign, BASELINE_LINE))) {
      return { fast: false, reason: `index.html ${sign} metas and copy-baseline.json ${sign} rows do not pair up` };
    }
  }
  return { fast: true, reason: `tag-only: ${page.length} verification meta line(s) + matching copy-baseline rows` };
}

function fromGit(base, head) {
  const git = (...a) => execFileSync("git", a, { encoding: "utf8", maxBuffer: 64 << 20 });
  const files = git("diff", "--name-only", `${base}...${head}`).split("\n");
  const plan = { heavy: isHeavy(files), fast: false, reason: "not tag-only" };
  const changed = files.map((f) => f.trim()).filter(Boolean);
  if (changed.length > 0 && changed.length <= 2) {
    const patch = git("diff", "--unified=0", "--no-color", "--no-ext-diff", `${base}...${head}`, "--", ...changed);
    const r = tagOnly(changed, patch, (p) => { try { return git("show", `${head}:${p}`); } catch { return null; } });
    plan.fast = r.fast; plan.reason = r.reason;
    if (r.fast) plan.heavy = false;
  }
  return plan;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
  if (args.includes("--base")) {
    let plan;
    try { plan = fromGit(opt("--base"), opt("--head")); }
    catch (e) { plan = { heavy: true, fast: false, reason: `git failed, full gate: ${String(e.message).split("\n")[0]}` }; }
    console.error(`ci-plan: ${plan.reason}`);
    console.log(`heavy=${plan.heavy}\nfast=${plan.fast}`);
  } else {
    const files = readFileSync(0, "utf8").split("\n");
    console.log(`heavy=${isHeavy(files)}`);
  }
}
