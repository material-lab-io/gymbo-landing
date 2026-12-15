/**
 * gy-hzityw: the ONE place the USD->INR rate behind our competitor price copy lives.
 * Refreshing it is a one-line change here (plus the regenerated copy baseline); do not retype the rate
 * in a string. Rate: open.er-api.com, updated 2026-12-15 00:02 UTC (1 USD = 92.27 INR); the exact rate is used,
 * not a rounded one. Pass the EXACT monthly USD rate read from the vendor page (TrueCoach Starter is 26.34, Standard
 * 57.99), not the rounded "$26" the copy shows: content's spec rounds the converted figure, not the dollars.
 * Converted figures round to the nearest 50 rupees and always read as approximate.
 */
export const USD_INR = 92.27;
export const FX_ASOF_DISPLAY = "15 Dec 2026";

/** USD per month -> rupees, nearest ₹50, comma-formatted ("2,200"). */
export function inrFromUsd(usd: number): string {
  return (Math.round((usd * USD_INR) / 50) * 50).toLocaleString("en-US");
}

/** The footnote tail that states the rate and its date. The only user-visible place the rate appears. */
export const FX_FOOTNOTE = `₹ at about ₹${USD_INR} to the US dollar, open.er-api.com rate, ${FX_ASOF_DISPLAY}, approximate`;
