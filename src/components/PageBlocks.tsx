import type { Author, ComparisonTable } from "../content/blog/posts";
import { F, SERIF, SANS } from "../forge-ui";

/* gm-3qg.4.1: the page template blocks for comparison and buyer pages. The fourth block, the questions, is the
   FAQ section ArticlePage already renders from post.faq (the same source as the page's FAQPage JSON-LD).
   scripts/check-page-template.mjs holds every page that uses them to the template's counts. */

const BLANK_CELL = "Not listed on the pages we read";
const WAITLIST_PHRASE = "join the waitlist";

export function KeyTakeaways({ items }: { items: string[] }) {
  return (
    <section data-block="takeaways" aria-labelledby="key-takeaways" className="mt-8 rounded-2xl p-5 md:p-6" style={{ background: F.beigeCard, fontFamily: SANS }}>
      <h2 id="key-takeaways" className="text-[clamp(20px,2.6vw,26px)] font-black" style={{ fontFamily: SERIF, color: F.ink }}>Key takeaways</h2>
      <ul className="mt-3 list-disc pl-5 flex flex-col gap-2 text-[15.5px]" style={{ color: F.ink, lineHeight: 1.65 }}>
        {items.map((t) => <li key={t}>{t}</li>)}
      </ul>
    </section>
  );
}

export function CompareTable({ table }: { table: ComparisonTable }) {
  return (
    <div data-block="table" className="article-prose mt-8" style={{ color: F.inkMuted, fontFamily: SANS, fontSize: "15.5px", lineHeight: 1.75 }}>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Table: scroll horizontally to see all columns">
        <table>
          <caption>{table.caption}</caption>
          <thead>
            <tr>{table.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr>
          </thead>
          <tbody>
            {table.rows.map(([label, ...cells]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {cells.map((c, i) => <td key={i}>{c || BLANK_CELL}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.source && <p className="text-[13px]" style={{ color: F.inkLabel }}>{table.source}</p>}
    </div>
  );
}

/** An answer's text stays word for word as the JSON-LD has it; only the waitlist phrase becomes a link. */
export function FaqAnswer({ text }: { text: string }) {
  const at = text.indexOf(WAITLIST_PHRASE);
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      {/* The home page has no waitlist address of its own; its FAQ section holds the Android email list. */}
      <a href="/#faq" className="underline underline-offset-2" style={{ color: F.amberText }}>{WAITLIST_PHRASE}</a>
      {text.slice(at + WAITLIST_PHRASE.length)}
    </>
  );
}

export function AuthorBox({ author, updated }: { author: Author; updated: string }) {
  return (
    <aside data-block="author" aria-label="About the author" className="mt-14 flex gap-4 items-start rounded-2xl p-5 md:p-6" style={{ background: F.beigeCard, fontFamily: SANS }}>
      <img src={author.photo} alt={author.name} width={64} height={64} loading="lazy" decoding="async" className="w-16 h-16 rounded-full object-cover shrink-0" />
      <div className="min-w-0 text-[14px]" style={{ color: F.inkMuted, lineHeight: 1.6 }}>
        <p className="font-bold text-[16px]" style={{ color: F.ink }}>{author.name}</p>
        <p>{author.role}</p>
        <p className="mt-2">{author.credential}</p>
        <p className="mt-2"><a href={author.linkedin} rel="noopener" className="underline underline-offset-2" style={{ color: F.amberText }}>LinkedIn</a> · Updated {updated}</p>
      </div>
    </aside>
  );
}
