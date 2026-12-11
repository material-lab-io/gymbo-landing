import { Download, Copy } from "lucide-react";
import { F, SERIF, SANS, SHADOW } from "../../forge-ui";
import { TRACKER_TOOL, TRACKER_TABS, TRACKER_STEPS, TRACKER_SHEET_COPY_URL, TRACKER_XLSX_URL } from "../../content/tools/tools";
import { ToolLayout, Card } from "./ToolLayout";

// gm-c9g.1: free client session tracker. The sheet is the tool: this page offers a Google
// Sheets copy link and the same template as an .xlsx (scripts/build-session-tracker-xlsx.py).

const btn = "inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full font-bold text-[15px] transition-transform duration-150 hover:-translate-y-px active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 gy-focus-ring-light";
const body = { color: F.inkMuted, fontFamily: SANS, lineHeight: 1.6 } as const;

export function TrackerTool() {
  return (
    <ToolLayout tool={TRACKER_TOOL} gymboLine="Gymbo is an app for independent personal trainers: punch a class in a couple of taps, and balances update themselves.">
      <div className="grid gap-6 lg:grid-cols-2 items-start">
        <Card>
          <h2 className="text-[19px] font-black" style={{ fontFamily: SERIF, color: F.ink }}>Get the sheet</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {TRACKER_SHEET_COPY_URL && (
              <a href={TRACKER_SHEET_COPY_URL} target="_blank" rel="noopener" className={btn} style={{ background: F.marigold, color: F.onCta, boxShadow: SHADOW.cta, fontFamily: SANS }}>
                <Copy size={18} aria-hidden /> Copy to Google Sheets
              </a>
            )}
            <a href={TRACKER_XLSX_URL} download className={btn} style={{ background: "var(--g-color-neutral-light-0)", color: F.ink, border: "1px solid var(--g-color-grey-icon-muted-light)", fontFamily: SANS }}>
              <Download size={18} aria-hidden /> Download Excel
            </a>
          </div>
          <p className="mt-5 text-[15px]" style={body}>
            To get it, press <strong>Copy to Google Sheets</strong>, sign in to Google, and Google makes your own copy in your Drive. Or press <strong>Download Excel</strong> for the .xlsx file. The template is empty apart from two example clients, Client A and Client B. Delete them when you add your own.
          </p>
        </Card>
        <Card>
          <h2 className="text-[19px] font-black" style={{ fontFamily: SERIF, color: F.ink }}>It has five tabs</h2>
          <ul className="mt-4 flex flex-col gap-3 text-[15px]" style={body}>
            {TRACKER_TABS.map((t) => (
              <li key={t.name}><strong style={{ color: F.ink }}>{t.name}</strong>: {t.what}</li>
            ))}
          </ul>
        </Card>
      </div>

      <section aria-labelledby="tracker-steps" className="mt-12 max-w-[680px]">
        <h2 id="tracker-steps" className="text-[clamp(22px,3vw,30px)] font-black" style={{ fontFamily: SERIF, letterSpacing: "-0.02em", color: F.ink }}>How to use it</h2>
        <ol className="mt-5 flex flex-col gap-3 list-decimal pl-5 text-[15.5px]" style={body}>
          {TRACKER_STEPS.map((s) => <li key={s.lead}><strong style={{ color: F.ink }}>{s.lead}</strong> {s.rest}</li>)}
        </ol>
      </section>
    </ToolLayout>
  );
}
