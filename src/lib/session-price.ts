// gm-inh.5: pure logic for /tools/session-price-calculator/. No React, no DOM: tests import this file directly
// (Node type stripping), so keep it to erasable TypeScript only.
import { readAmount } from "./tool-money.ts";

export type GstMode = "included" | "on-top";
export interface PackInput { size: string; discount: string }
export interface PriceInput {
  income: string; sessions: string; costs: string; share: string; cancel: string;
  gst: string; gstMode: GstMode; packs: PackInput[];
}
export interface Pack { size: number; price: number; perSession: number }
export type PriceResult =
  | { state: "empty" }            // income or sessions not typed yet
  | { state: "unreadable"; field: string }
  | { state: "zero-sessions" }
  | { state: "over-100" }         // gym share, cancellations or a discount at 100 or more
  | { state: "ok"; income: number; costs: number; paidSessions: number; rate: number; gst: number | null; gstMode: GstMode; packs: Pack[] };

const percent = (raw: string) => readAmount(raw.trim().replace(/%$/, ""));

/** Up to the next ₹10. The epsilon stops 500.0000000001 (float noise) becoming 510. */
export const roundUp10 = (n: number): number => Math.ceil(n / 10 - 1e-9) * 10;

export function priceSessions(i: PriceInput): PriceResult {
  const fields = {
    income: readAmount(i.income), sessions: readAmount(i.sessions), costs: readAmount(i.costs),
    share: percent(i.share), cancel: percent(i.cancel), gst: percent(i.gst),
  };
  for (const [field, v] of Object.entries(fields)) if (!v.valid) return { state: "unreadable", field };
  if (i.sessions.trim() !== "" && fields.sessions.value === 0) return { state: "zero-sessions" };
  if (fields.share.value >= 100 || fields.cancel.value >= 100) return { state: "over-100" };
  if (fields.income.value === 0 || fields.sessions.value === 0) return { state: "empty" };

  const paidSessions = fields.sessions.value * 4 * (1 - fields.cancel.value / 100);
  const gst = i.gst.trim() === "" ? null : fields.gst.value;
  // A price that includes GST has to carry it on top of what the trainer keeps.
  const gstFactor = gst !== null && i.gstMode === "included" ? 1 + gst / 100 : 1;
  const rate = roundUp10(((fields.income.value + fields.costs.value) / paidSessions / (1 - fields.share.value / 100)) * gstFactor);

  const packs: Pack[] = [];
  for (const [n, p] of i.packs.entries()) {
    const size = readAmount(p.size);
    const discount = percent(p.discount);
    if (!size.valid || !discount.valid) return { state: "unreadable", field: `pack${n}` };
    if (discount.value >= 100) return { state: "over-100" };
    const count = Math.floor(size.value);
    if (count < 1) continue;
    const price = Math.round(rate * count * (1 - discount.value / 100));
    packs.push({ size: count, price, perSession: Math.round(price / count) });
  }
  return { state: "ok", income: fields.income.value, costs: fields.costs.value, paidSessions: Math.round(paidSessions * 10) / 10, rate, gst, gstMode: i.gstMode, packs };
}
