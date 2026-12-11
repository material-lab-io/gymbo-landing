// gm-c9g.2: free client-side tools. Each tool page's FAQ is shown on the page and copied
// word for word into its <slug>/index.html FAQPage JSON-LD (scripts/check-jsonld-sync.mjs).
export interface ToolFaq { q: string; a: string }
export interface ToolDef {
  slug: string; // served at /tools/<slug>/
  title: string;
  dek: string;
  faq: ToolFaq[];
  related: { href: string; label: string }[];
}

export const INVOICE_TOOL: ToolDef = {
  slug: "invoice-generator",
  title: "Free invoice generator for personal trainers",
  dek: "Fill in your classes and rate, add your UPI ID, then save the invoice as a PDF. Prices in ₹. Nothing you type leaves this page.",
  faq: [
    { q: "Is my data saved or sent anywhere?", a: "No. The invoice is built in your browser. Nothing you type is stored or sent, so close the tab and it is gone." },
    { q: "How do I save the invoice as a PDF?", a: "Tap Save as PDF. In the print window, set the printer to Save as PDF. On an iPhone, tap Share in that window, then Save to Files." },
    { q: "Does this tool add GST?", a: "No. It adds no tax and states no tax rate. If you are registered, type your GSTIN and ask your CA which rate applies to you." },
    { q: "What should a trainer invoice show?", a: "Your name, the client's name, an invoice number, the date, the classes with their rate, the total and how to pay." },
  ],
  related: [
    { href: "/tools/payment-reminder/", label: "Payment reminder message generator" },
    { href: "/fee-reminders/", label: "Fee reminders for personal trainers" },
    { href: "/session-pack-tracker/", label: "Session pack tracker" },
  ],
};

export const REMINDER_TOOL: ToolDef = {
  slug: "payment-reminder",
  title: "WhatsApp payment reminder for personal trainers",
  dek: "Pick the situation, fill in the amount and date, and copy a message ready for WhatsApp. You send it from your own phone.",
  faq: [
    { q: "Does Gymbo send the message to my client?", a: "No. You copy the message and send it from your own WhatsApp, one to one." },
    { q: "When should I send a fee reminder?", a: "Once when 3 classes or fewer are left, once on the due date, and once a few days after if it is unpaid." },
    { q: "How do I ask a client for payment politely?", a: "Name the amount, the classes it covers and a date. Keep it to two or three lines and leave out apologies." },
    { q: "Is what I type saved anywhere?", a: "No. The message is built in your browser and nothing is stored or sent." },
  ],
  related: [
    { href: "/tools/invoice-generator/", label: "Invoice generator for personal trainers" },
    { href: "/fee-reminders/", label: "Fee reminders for personal trainers" },
    { href: "/guide/take-payments-upi-personal-trainer/", label: "Take payments by UPI" },
  ],
};

export const TOOLS: ToolDef[] = [INVOICE_TOOL, REMINDER_TOOL];
