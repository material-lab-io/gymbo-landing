// gm-inh.7.1: copy and gate for the email capture on tool and buyer pages.
//
// CONSENT_LINE is the gymbo rig's approved text gg-email-v1 (DPDP, gy-12atzr.2, Kaushik OK 12 Dec, contact
// address hello@getgymbo.com). Landing does not write privacy text: it is copied exactly from the bead.
// The form still renders nothing until VITE_EMAIL_CAPTURE=1, which stays off until hello@ + grievance@ deliver,
// privacy addition B is live (it ships with this PR, on /privacy/) and the real store is wired (gy-12atzr).
// The line is stored as the text before and after the words "Privacy policy" so the component can render
// those two words as a link to /privacy/.
export const CAPTURE_LINE = "Get Gymbo updates and new free tools by email";
export const CAPTURE_BUTTON = "Subscribe";
export const CAPTURE_SUCCESS = "Done. We will email you Gymbo updates and tips.";
export const CONSENT_LINE: { before: string; after: string } | null = {
  before:
    "Press Subscribe to get Gymbo product updates and tips by email. To stop, email hello@getgymbo.com and we delete your address. ",
  after: "",
};
export const CONSENT_VERSION = "gg-email-v1";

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
// approved consent line and privacy addition B are live.
export function captureEnabled(): boolean {
  const on = (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_EMAIL_CAPTURE === "1";
  return on && CONSENT_LINE !== null;
}
