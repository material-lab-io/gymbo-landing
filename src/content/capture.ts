// gm-inh.7.1: copy and gate for the email capture on tool and buyer pages.
//
// CONSENT_LINE is the gymbo rig's approved text gg-email-v1 (DPDP, gy-12atzr.2, Kaushik OK 12 Dec, contact
// address hello@getgymbo.com). Landing does not write privacy text: it is copied exactly from the bead.
// ON since gm-inh.7.1.1 (12 Dec): the store is live (#420), privacy addition B is live (#421) and the consent
// line is approved. VITE_EMAIL_CAPTURE=0 at build time is the off switch; unset means on. The form still
// renders nothing while CONSENT_LINE is null.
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

// Build-time switch, ON unless VITE_EMAIL_CAPTURE=0 (a committed default: .env.production is gitignored, and
// this keeps the preview, CI and hand-deploy builds identical to the production build).
export function captureEnabled(): boolean {
  const off = (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_EMAIL_CAPTURE === "0";
  return !off && CONSENT_LINE !== null;
}
