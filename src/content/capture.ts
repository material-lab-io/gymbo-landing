// gm-inh.7.1: copy and gate for the "new free tools by email" capture.
//
// CONSENT_LINE and CONSENT_VERSION belong to the gymbo rig (DPDP, gy-12atzr). Landing does not write
// privacy text. Until gymbo pm approves a line it stays null, and EmailCapture renders nothing.
// CAPTURE_LINE is the one-line ask pm set on 12 Dec (no mail is sent in this work, so no "email me the sheet").
export const CAPTURE_LINE = "Get new free trainer tools by email";
export const CAPTURE_BUTTON = "Get tools by email";
export const CONSENT_LINE: string | null = null;
export const CONSENT_VERSION: string | null = null;

// Buyer pages that carry the capture (pm, 12 Dec). /pricing/ is left alone: its Start free CTA stays alone.
export const CAPTURE_BUYER_SLUGS = [
  "session-pack-tracker",
  "fee-reminders",
  "gym-fees-app",
  "attendance-app-for-trainers",
  "session-tracker",
  "trainer-crm",
  "client-management-app-for-trainers",
] as const;

// Build-time switch, off by default. Merging this code exposes nothing; the flag is turned on only once the
// store (gy-12atzr) and the approved consent line are wired.
export function captureEnabled(): boolean {
  const on = (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_EMAIL_CAPTURE === "1";
  return on && CONSENT_LINE !== null && CONSENT_VERSION !== null;
}
