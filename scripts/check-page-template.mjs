// gm-3qg.4.1: every built page that carries the template's "Key takeaways" block keeps the template's rules
// (gymbo_gtm pm growth/templates/page-template-gm-3qg.4.md): five takeaways, a table with a caption and
// header cells, five to eight questions, and no author box until Kaushik OKs it (gm-3qg.6).
import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const AUTHOR_BOX_APPROVED = false; // gm-3qg.6

export function checkPage(html) {
  const findings = [];
  if (!AUTHOR_BOX_APPROVED && html.includes('data-block="author"')) findings.push("author box is off until gm-3qg.6");
  const block = /<section[^>]*data-block="takeaways"[\s\S]*?<\/section>/.exec(html)?.[0];
  if (!block) return findings;
  const bullets = (block.match(/<li[\s>]/g) ?? []).length;
  if (bullets !== 5) findings.push(`Key takeaways has ${bullets} bullets, not 5`);
  if (!/<caption[\s>]/.test(html) || !/<th[\s>]/.test(html)) findings.push("no comparison table with a caption and header cells");
  const questions = (html.match(/<details[^>]*class="faq\b/g) ?? []).length;
  if (questions < 5 || questions > 8) findings.push(`${questions} questions, not 5 to 8`);
  return findings;
}

const pages = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? pages(join(dir, e.name)) : e.name.endsWith(".html") ? [join(dir, e.name)] : []);

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const files = pages(process.argv[2] ?? "dist");
  if (!files.length) { console.error("COULD NOT EVALUATE page template: no built pages"); process.exit(2); }
  const bad = files.flatMap((f) => checkPage(readFileSync(f, "utf8")).map((m) => `${f}: ${m}`));
  if (bad.length) { console.error(`FAIL: page template\n  ${bad.join("\n  ")}`); process.exit(1); }
  console.log(`OK: page template rules hold on ${files.length} built page(s).`);
}
