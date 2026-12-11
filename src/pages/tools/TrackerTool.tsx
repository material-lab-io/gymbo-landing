import { Download, Copy } from "lucide-react";
import { F, SERIF, SANS, SHADOW } from "../../forge-ui";
import { TRACKER_TOOL, TRACKER_STEPS, TRACKER_SHEET_COPY_URL, TRACKER_XLSX_URL } from "../../content/tools/tools";
import { ToolLayout, Card } from "./ToolLayout";

// gm-c9g.1: free client session tracker. The sheet is the tool: this page offers a Google
// Sheets copy link and the same template as an .xlsx (scripts/build-session-tracker-xlsx.py).

const TABS: { name: string; what: string }[] = [
  { name: "Clients", what: "Name, phone (optional), sessions in pack, pack price in ₹, start date" },
  { name: "Sessions", what: "Date, client, punched Yes or No" },
  { name: "Payments", what: "Date paid, client, amount in ₹, UPI or cash, next due date" },
  { name: "Summary", what: "Sessions used, sessions left and amount due per client, filled in by formulas" },
];

const btn = "inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full font-bold text-[15px] transition-transform duration-150 hover:-translate-y-px active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 gy-focus-ring-light";

export function TrackerTool() {
  return (
    <ToolLayout tool={TRACKER_TOOL} gymboLine="Gymbo counts each client's sessions left and shows who owes you, on your phone, without a sheet to keep up.">
      <div className="grid gap-6 lg:grid-cols-2 items-start">
        <Card>
          <h2 className="text-[19px] font-black" style={{ fontFamily: SERIF, color: F.ink }}>Get the sheet</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {TRACKER_SHEET_COPY_URL && (
              <a href={TRACKER_SHEET_COPY_URL} target="_blank" rel="noopener" className={btn} style={{ background: F.marigold, color: F.onCta, boxShadow: SHADOW.cta, fontFamily: SANS }}>
                <Copy size={18} /> Copy to Google Sheets
              </a>
            )}
            <a href={TRACKER_XLSX_URL} download className={btn} style={{ background: "var(--g-color-neutral-light-0)", color: F.ink, border: "1px solid var(--g-color-grey-icon-muted-light)", fontFamily: SANS }}>
              <Download size={18} /> Download for Excel (.xlsx)
            </a>
          </div>
          <ol className="mt-6 flex flex-col gap-3 list-decimal pl-5 text-[15px]" style={{ color: F.inkMuted, fontFamily: SANS, lineHeight: 1.6 }}>
            {TRACKER_STEPS.map((s) => <li key={s}>{s}</li>)}
          </ol>
        </Card>
        <Card>
          <h2 className="text-[19px] font-black" style={{ fontFamily: SERIF, color: F.ink }}>What is in the sheet</h2>
          <dl className="mt-4 flex flex-col gap-3">
            {TABS.map((t) => (
              <div key={t.name}>
                <dt className="text-[14px] font-bold" style={{ color: F.ink, fontFamily: SANS }}>{t.name}</dt>
                <dd className="text-[14.5px]" style={{ color: F.inkMuted, fontFamily: SANS, lineHeight: 1.55 }}>{t.what}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </div>
    </ToolLayout>
  );
}
