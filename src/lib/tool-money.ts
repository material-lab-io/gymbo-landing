// gm-c9g.2: pure money + message logic for the free tools (/tools/invoice-generator/, /tools/payment-reminder/).
// No React, no DOM: tests/tool-money.test.mjs imports this file directly (Node type stripping), so keep it to
// erasable TypeScript only (annotations, no enums or namespaces).

export interface AmountInput { value: number; valid: boolean }

/**
 * Read a typed amount the way an Indian trainer writes it. Ignored: a leading ₹ / Rs / Rs. / INR, a trailing /-,
 * grouping commas and spaces (Indian or Western). A trailing k means thousands (1.5k = 1500). Empty = 0, valid.
 * Anything else (letters, two dots, a minus) = 0 and valid: false, so the page can show a hint instead of guessing.
 */
export function readAmount(raw: string): AmountInput {
  let t = raw.trim().toLowerCase();
  if (t === "") return { value: 0, valid: true };
  t = t.replace(/^(₹|rs\.?|inr)\s*/, "").replace(/\/-$/, "").replace(/[\s,]/g, "");
  let mult = 1;
  if (t.endsWith("k")) { mult = 1000; t = t.slice(0, -1); }
  if (!/^\d+(\.\d+)?$/.test(t)) return { value: 0, valid: false };
  return { value: Math.round(parseFloat(t) * mult * 100) / 100, valid: true };
}

/** Shown beside a field whose amount readAmount() cannot read. */
export const AMOUNT_HINT = "Type a number, like 1,500 or 1.5k.";

/** The number only (0 when empty or not readable). */
export function parseAmount(raw: string): number {
  return readAmount(raw).value;
}

/** ₹ amount in Indian grouping (1,23,456); paise as 2 digits (8,000.50), none when whole. */
export function inr(n: number): string {
  const v = Number.isFinite(n) ? n : 0;
  const paise = Math.round(v * 100) % 100 !== 0;
  return "₹" + v.toLocaleString("en-IN", { minimumFractionDigits: paise ? 2 : 0, maximumFractionDigits: 2 });
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** yyyy-mm-dd (date input value) -> "15 Dec 2026"; empty stays empty. */
export function shortDate(iso: string, withYear = true): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return "";
  return `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]}${withYear ? " " + m[1] : ""}`;
}

export type Tone = "before" | "due" | "late";
export interface ReminderInput { client: string; amount: number; due: string; left: string; upi: string; trainer: string }

/** The WhatsApp reminder text. With no amount, no sentence names a figure ("Your fee is due today"). */
export function reminderText(tone: Tone, i: ReminderInput): string {
  const hi = `Hi ${i.client.trim() || "there"},`;
  const has = i.amount > 0;
  const fee = has ? `Your fee of ${inr(i.amount)}` : "Your fee";
  const by = i.due ? ` by ${shortDate(i.due, false)}` : "";
  const left = parseInt(i.left, 10);
  const pay = i.upi.trim() ? `\nUPI: ${i.upi.trim()}` : "";
  const sign = i.trainer.trim() ? `\n${i.trainer.trim()}` : "";
  let body: string;
  if (tone === "before") {
    const leftLine = !Number.isFinite(left) || left < 0 ? "" : left === 0 ? "Your pack is finished. " : `You have ${left} ${left === 1 ? "class" : "classes"} left in your pack. `;
    body = has
      ? `${leftLine}The next pack is ${inr(i.amount)}. Please pay${by} so we keep going without a break.`
      : `${leftLine}Please pay for the next pack${by} so we keep going without a break.`;
  } else if (tone === "due") {
    body = `${fee} is due today. Please pay today.`;
  } else {
    body = `${fee}${i.due ? ` was due on ${shortDate(i.due, false)}` : " is overdue"}. Please pay this week, or tell me if you need a few more days.`;
  }
  return `${hi}\n${body}${pay}\nThank you!${sign}`;
}
