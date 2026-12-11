import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { F, SERIF, SANS, RADIUS } from "../../forge-ui";
import { REMINDER_TOOL } from "../../content/tools/tools";
import { ToolLayout, Field, Card, ActionButton, fieldClass, fieldStyle, inr, shortDate, parseAmount } from "./ToolLayout";

// gm-c9g.2: client-side WhatsApp reminder text. No storage, no fetch, no wa.me link:
// the trainer copies the text and sends it from their own phone (Gymbo does not message clients).

type Tone = "before" | "due" | "late";
const TONES: { id: Tone; label: string }[] = [
  { id: "before", label: "Classes running low" },
  { id: "due", label: "Due today" },
  { id: "late", label: "Overdue" },
];

export interface ReminderInput { client: string; amount: number; due: string; left: string; upi: string; trainer: string }

/** The message text. Exported so tests can check it without a browser. */
export function reminderText(tone: Tone, i: ReminderInput): string {
  const hi = `Hi ${i.client.trim() || "there"},`;
  const amt = i.amount > 0 ? inr(i.amount) : "the fee";
  const by = i.due ? ` by ${shortDate(i.due, false)}` : "";
  const left = parseInt(i.left, 10);
  const pay = i.upi.trim() ? `\nUPI: ${i.upi.trim()}` : "";
  const sign = i.trainer.trim() ? `\n${i.trainer.trim()}` : "";
  let body: string;
  if (tone === "before") {
    const leftLine = !Number.isFinite(left) || left < 0 ? "" : left === 0 ? "Your pack is finished. " : `You have ${left} ${left === 1 ? "class" : "classes"} left in your pack. `;
    body = i.amount > 0
      ? `${leftLine}The next pack is ${amt}. Please pay${by} so we keep going without a break.`
      : `${leftLine}Please pay for the next pack${by} so we keep going without a break.`;
  } else if (tone === "due") {
    body = `Your fee of ${amt} is due today. Please pay today.`;
  } else {
    body = `Your fee of ${amt}${i.due ? ` was due on ${shortDate(i.due, false)}` : " is overdue"}. Please pay this week, or tell me if you need a few more days.`;
  }
  return `${hi}\n${body}${pay}\nThank you!${sign}`;
}

export function ReminderTool() {
  const [tone, setTone] = useState<Tone>("before");
  const [client, setClient] = useState("");
  const [amount, setAmount] = useState("8000");
  const [due, setDue] = useState("");
  const [left, setLeft] = useState("2");
  const [upi, setUpi] = useState("");
  const [trainer, setTrainer] = useState("");
  const [copied, setCopied] = useState(false);

  const text = reminderText(tone, { client, amount: parseAmount(amount), due, left, upi, trainer });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Older browsers / insecure context: select the text so the trainer can copy by hand.
      const el = document.getElementById("reminder-text") as HTMLTextAreaElement | null;
      el?.select();
      document.execCommand?.("copy");
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout tool={REMINDER_TOOL} gymboLine="Gymbo shows which clients owe you and how many classes each has left, so you know who to remind. Tap a WhatsApp reminder template and send it from your own WhatsApp.">
      <div className="grid gap-6 lg:grid-cols-2 items-start">
        <Card>
          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()} autoComplete="off">
            <fieldset>
              <legend className="text-[13px] font-semibold mb-2" style={{ color: F.ink, fontFamily: SANS }}>Situation</legend>
              <div className="flex flex-wrap gap-2">
                {TONES.map((t) => (
                  <label key={t.id} className="inline-flex items-center gap-2 min-h-11 px-4 rounded-full cursor-pointer text-[14px] font-semibold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-offset-2" style={{ fontFamily: SANS, color: F.ink, background: tone === t.id ? "var(--g-color-brand-marigold-500)" : "var(--g-color-neutral-light-0)", border: "1px solid var(--g-color-grey-icon-muted-light)" }}>
                    <input type="radio" name="tone" value={t.id} checked={tone === t.id} onChange={() => setTone(t.id)} className="sr-only" />
                    {t.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <Field id="rem-client" label="Client name"><input id="rem-client" className={fieldClass} style={fieldStyle} value={client} onChange={(e) => setClient(e.target.value)} placeholder="Aman" /></Field>
            <div className="grid grid-cols-2 gap-4">
              <Field id="rem-amount" label="Amount ₹"><input id="rem-amount" inputMode="decimal" className={fieldClass} style={fieldStyle} value={amount} onChange={(e) => setAmount(e.target.value)} /></Field>
              <Field id="rem-due" label="Due date (optional)"><input id="rem-due" type="date" className={fieldClass} style={fieldStyle} value={due} onChange={(e) => setDue(e.target.value)} /></Field>
            </div>
            {tone === "before" && (
              <Field id="rem-left" label="Classes left"><input id="rem-left" inputMode="numeric" className={fieldClass} style={fieldStyle} value={left} onChange={(e) => setLeft(e.target.value)} /></Field>
            )}
            <Field id="rem-upi" label="Your UPI ID (optional)"><input id="rem-upi" className={fieldClass} style={fieldStyle} value={upi} onChange={(e) => setUpi(e.target.value)} placeholder="riya@okaxis" /></Field>
            <Field id="rem-trainer" label="Sign off as (optional)"><input id="rem-trainer" className={fieldClass} style={fieldStyle} value={trainer} onChange={(e) => setTrainer(e.target.value)} placeholder="Riya" /></Field>
          </form>
        </Card>

        <div className="flex flex-col gap-4 lg:sticky lg:top-6">
          <label htmlFor="reminder-text" className="text-[19px] font-black" style={{ fontFamily: SERIF, color: F.ink }}>Your message</label>
          <textarea id="reminder-text" readOnly value={text} rows={9} className="w-full p-5 text-[15px] resize-none [overflow-wrap:anywhere] gy-focus-ring-light focus-visible:outline-none focus-visible:ring-2" style={{ background: "var(--g-color-neutral-light-0)", border: "1px solid var(--c-line)", borderRadius: RADIUS.lg, color: F.ink, fontFamily: SANS, lineHeight: 1.6 }} />
          <div className="flex flex-wrap items-center gap-3">
            <ActionButton onClick={copy} ariaLive>{copied ? <><Check size={18} /> Copied</> : <><Copy size={18} /> Copy message</>}</ActionButton>
            <span className="text-[13px]" style={{ color: F.inkLabel, fontFamily: SANS }}>Paste it in WhatsApp and send it yourself. Nothing is saved or sent.</span>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
