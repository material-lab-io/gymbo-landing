import { useEffect, useState } from "react";
import { Plus, Trash2, Printer } from "lucide-react";
import { F, SERIF, SANS, RADIUS } from "../../forge-ui";
import { INVOICE_TOOL } from "../../content/tools/tools";
import { ToolLayout, Field, Card, ActionButton, fieldClass, fieldStyle, inr, shortDate, todayIso, parseAmount, readAmount } from "./ToolLayout";
import { AMOUNT_HINT } from "../../lib/tool-money";

// gm-c9g.2: client-side invoice. No storage, no fetch: state lives in React only and
// "Save as PDF" is window.print() with the print CSS below (prints #invoice-sheet only).
// No tax maths (pm ruling gm-c9g.9: rates wait for a CA check); GSTIN is free text.

interface Line { id: number; label: string; qty: string; rate: string }

const PRINT_CSS = `
@media print {
  body *:not(:has(#invoice-sheet)):not(#invoice-sheet):not(#invoice-sheet *) { display: none !important; }
  *:has(#invoice-sheet) { display: block !important; margin: 0 !important; padding: 0 !important; max-width: none !important; position: static !important; background: none !important; }
  #invoice-sheet { width: 100%; box-shadow: none !important; border: 0 !important; padding: 0 !important; }
  @page { margin: 16mm; }
}`;

const num = parseAmount;

export function InvoiceTool() {
  const [trainer, setTrainer] = useState("");
  const [phone, setPhone] = useState("");
  const [gstin, setGstin] = useState("");
  const [client, setClient] = useState("");
  const [invNo, setInvNo] = useState("INV-001");
  const [date, setDate] = useState("");
  const [due, setDue] = useState("");
  const [upi, setUpi] = useState("");
  const [note, setNote] = useState("");
  const [lines, setLines] = useState<Line[]>([{ id: 1, label: "Personal training classes", qty: "12", rate: "800" }]);
  const [nextId, setNextId] = useState(2);

  // Prerender has no "today": fill the date after mount.
  useEffect(() => { setDate((d) => d || todayIso()); }, []);

  const setLine = (id: number, patch: Partial<Line>) => setLines((ls) => ls.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  const addLine = () => { setLines((ls) => [...ls, { id: nextId, label: "", qty: "1", rate: "" }]); setNextId((n) => n + 1); };
  const dropLine = (id: number) => setLines((ls) => (ls.length > 1 ? ls.filter((l) => l.id !== id) : ls));
  const badAmount = lines.some((l) => !readAmount(l.qty).valid || !readAmount(l.rate).valid);
  const total = lines.reduce((s, l) => s + num(l.qty) * num(l.rate), 0);

  const cell = { fontFamily: SANS, color: F.ink } as const;

  return (
    <ToolLayout tool={INVOICE_TOOL} gymboLine="Sending invoices every month? Gymbo counts each client's classes and payments for you, and makes a PDF statement you share on WhatsApp.">
      <style>{PRINT_CSS}</style>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] items-start">
        <Card>
          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()} autoComplete="off">
            <h2 className="text-[19px] font-black" style={{ fontFamily: SERIF, color: F.ink }}>Your details</h2>
            <Field id="inv-trainer" label="Your name or business"><input id="inv-trainer" className={fieldClass} style={fieldStyle} value={trainer} onChange={(e) => setTrainer(e.target.value)} placeholder="Riya Fitness" /></Field>
            <Field id="inv-phone" label="Phone (optional)"><input id="inv-phone" inputMode="tel" className={fieldClass} style={fieldStyle} value={phone} onChange={(e) => setPhone(e.target.value)} /></Field>
            <Field id="inv-gstin" label="GSTIN (optional)" hint="Only if you are registered. No tax is added."><input id="inv-gstin" aria-describedby="inv-gstin-hint" className={fieldClass} style={fieldStyle} value={gstin} onChange={(e) => setGstin(e.target.value.toUpperCase())} maxLength={15} /></Field>
            <Field id="inv-upi" label="UPI ID (optional)"><input id="inv-upi" className={fieldClass} style={fieldStyle} value={upi} onChange={(e) => setUpi(e.target.value)} placeholder="riya@okaxis" /></Field>

            <h2 className="mt-3 text-[19px] font-black" style={{ fontFamily: SERIF, color: F.ink }}>Invoice</h2>
            <Field id="inv-client" label="Client name"><input id="inv-client" className={fieldClass} style={fieldStyle} value={client} onChange={(e) => setClient(e.target.value)} placeholder="Aman Shah" /></Field>
            <Field id="inv-no" label="Invoice number"><input id="inv-no" className={fieldClass} style={fieldStyle} value={invNo} onChange={(e) => setInvNo(e.target.value)} /></Field>
            <div className="grid grid-cols-2 gap-4">
              <Field id="inv-date" label="Date"><input id="inv-date" type="date" className={fieldClass} style={fieldStyle} value={date} onChange={(e) => setDate(e.target.value)} /></Field>
              <Field id="inv-due" label="Pay by (optional)"><input id="inv-due" type="date" className={fieldClass} style={fieldStyle} value={due} onChange={(e) => setDue(e.target.value)} /></Field>
            </div>

            <fieldset className="mt-2 flex flex-col gap-3">
              <legend className="text-[13px] font-semibold mb-2" style={{ color: F.ink, fontFamily: SANS }}>Items</legend>
              {lines.map((l, i) => (
                <div key={l.id} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_44px] gap-2 items-end">
                  <div className="col-span-3"><Field id={`inv-l${l.id}-label`} label={`Item ${i + 1}`}><input id={`inv-l${l.id}-label`} className={fieldClass} style={fieldStyle} value={l.label} onChange={(e) => setLine(l.id, { label: e.target.value })} /></Field></div>
                  <Field id={`inv-l${l.id}-qty`} label="Qty"><input id={`inv-l${l.id}-qty`} inputMode="decimal" className={fieldClass} style={{ ...fieldStyle, paddingInline: 10 }} value={l.qty} onChange={(e) => setLine(l.id, { qty: e.target.value })} /></Field>
                  <Field id={`inv-l${l.id}-rate`} label="Rate ₹"><input id={`inv-l${l.id}-rate`} inputMode="decimal" className={fieldClass} style={{ ...fieldStyle, paddingInline: 10 }} value={l.rate} onChange={(e) => setLine(l.id, { rate: e.target.value })} /></Field>
                  <button type="button" onClick={() => dropLine(l.id)} disabled={lines.length === 1} aria-label={`Remove item ${i + 1}`} className="grid place-items-center h-12 w-11 rounded-xl gy-focus-ring-light focus-visible:outline-none focus-visible:ring-2 disabled:opacity-40" style={{ color: F.inkMuted }}>
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
              {badAmount && <p id="inv-items-hint" role="status" className="text-[12.5px]" style={{ color: F.inkLabel, fontFamily: SANS }}>{AMOUNT_HINT}</p>}
              <button type="button" onClick={addLine} className="self-start inline-flex items-center gap-1.5 min-h-11 text-[14px] font-semibold gy-focus-ring-light focus-visible:outline-none focus-visible:ring-2 rounded-lg" style={{ color: F.amberText, fontFamily: SANS }}>
                <Plus size={16} /> Add item
              </button>
            </fieldset>

            <Field id="inv-note" label="Note (optional)"><input id="inv-note" className={fieldClass} style={fieldStyle} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Thank you for training with me." /></Field>
          </form>
        </Card>

        <div className="flex flex-col gap-4 lg:sticky lg:top-6">
          <section id="invoice-sheet" aria-label="Invoice preview" className="p-4 sm:p-6 md:p-8" style={{ background: "var(--g-color-neutral-light-0)", borderRadius: RADIUS.lg, border: "1px solid var(--c-line)", ...cell }}>
            <div className="flex flex-wrap justify-between gap-4">
              <div>
                <p className="text-[22px] font-black [overflow-wrap:anywhere]" style={{ fontFamily: SERIF }}>{trainer || "Your name"}</p>
                {phone && <p className="text-[13px] mt-1">{phone}</p>}
                {gstin && <p className="text-[13px] mt-1">GSTIN {gstin}</p>}
              </div>
              <div className="text-right text-[13px]">
                <p className="text-[15px] font-bold uppercase" style={{ letterSpacing: "0.08em" }}>Invoice</p>
                <p className="mt-1">{invNo}</p>
                {date && <p>{shortDate(date)}</p>}
              </div>
            </div>
            <p className="mt-6 text-[13px]" style={{ color: "var(--g-color-grey-icon-muted-light)" }}>Bill to</p>
            <p className="text-[16px] font-bold [overflow-wrap:anywhere]">{client || "Client name"}</p>

            <table className="mt-6 w-full text-[13px] sm:text-[14px]" style={{ borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--c-line)" }}>
                  <th scope="col" className="text-left font-semibold py-2">Item</th>
                  <th scope="col" className="text-right font-semibold py-2 px-2 whitespace-nowrap">Qty</th>
                  <th scope="col" className="text-right font-semibold py-2 px-2 whitespace-nowrap">Rate</th>
                  <th scope="col" className="text-right font-semibold py-2 whitespace-nowrap">Amount</th>
                </tr>
              </thead>
              <tbody>
                {lines.map((l) => (
                  <tr key={l.id} style={{ borderBottom: "1px solid var(--c-line)" }}>
                    <td className="py-2 pr-2 break-words">{l.label || "Item"}</td>
                    <td className="py-2 px-1.5 sm:px-2 text-right tabular-nums whitespace-nowrap">{num(l.qty)}</td>
                    <td className="py-2 px-1.5 sm:px-2 text-right tabular-nums whitespace-nowrap">{inr(num(l.rate))}</td>
                    <td className="py-2 text-right tabular-nums whitespace-nowrap">{inr(num(l.qty) * num(l.rate))}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row" colSpan={3} className="text-right pt-4 pr-4 text-[15px]">Total</th>
                  <td className="text-right pt-4 text-[18px] font-black tabular-nums whitespace-nowrap" data-testid="invoice-total">{inr(total)}</td>
                </tr>
              </tfoot>
            </table>

            {(due || upi) && (
              <div className="mt-6 text-[14px] flex flex-col gap-1">
                {due && <p>Please pay by {shortDate(due)}.</p>}
                {upi && <p>Pay by UPI to <span className="font-bold [overflow-wrap:anywhere]">{upi}</span></p>}
              </div>
            )}
            {note && <p className="mt-4 text-[14px] [overflow-wrap:anywhere]">{note}</p>}
          </section>
          <div className="flex flex-wrap items-center gap-3">
            <ActionButton onClick={() => window.print()}><Printer size={18} /> Save as PDF</ActionButton>
            <span className="text-[13px]" style={{ color: F.inkLabel, fontFamily: SANS }}>Nothing you type into the invoice is saved or sent.</span>
          </div>
        </div>
      </div>
      <section aria-label="Worked example" className="mt-12 max-w-[680px]">
        <h2 className="text-[clamp(20px,2.6vw,26px)] font-black" style={{ fontFamily: SERIF, letterSpacing: "-0.02em", color: F.ink }}>Worked example</h2>
        <p className="mt-3 text-[15.5px]" style={{ color: F.inkMuted, fontFamily: SANS, lineHeight: 1.7 }}>Example with made-up numbers. Asha trains Rohit twice a week. For 12 classes this month she types a rate of ₹800.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-[14.5px]" style={{ color: F.ink, fontFamily: SANS }}>
            <thead>
              <tr><th scope="col" className="py-2 pr-3">Line</th><th scope="col" className="py-2 pr-3">Classes</th><th scope="col" className="py-2 pr-3">Rate</th><th scope="col" className="py-2 text-right">Amount</th></tr>
            </thead>
            <tbody>
              <tr><td className="py-2 pr-3">Personal training, December</td><td className="py-2 pr-3">12</td><td className="py-2 pr-3">₹800</td><td className="py-2 text-right">₹9,600</td></tr>
              <tr><th scope="row" className="py-2 pr-3">Total</th><td className="py-2 pr-3" /><td className="py-2 pr-3" /><td className="py-2 text-right font-bold">₹9,600</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[15.5px]" style={{ color: F.inkMuted, fontFamily: SANS, lineHeight: 1.7 }}>She adds her UPI ID and a due date, saves the invoice as a PDF and sends the file to Rohit on WhatsApp. If Rohit pays ₹9,600 by UPI, she writes it against his classes in her own records.</p>
      </section>
    </ToolLayout>
  );
}
