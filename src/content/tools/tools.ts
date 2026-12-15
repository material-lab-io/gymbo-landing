import { PRICE_ANNUAL_INR_DISPLAY, PRICE_MONTHLY_INR } from "../../lib/trialAccess";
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
  title: "Free invoice app for personal trainers",
  dek: "Fill in your classes and rate, add your UPI ID, then save the invoice as a PDF. It runs in your browser with nothing to install, and nothing you type leaves this page.",
  faq: [
    { q: "Is what I type into the invoice saved or sent anywhere?", a: "No. The invoice is built in your browser. Nothing you type into the invoice is stored or sent, so close the tab and it is gone." },
    { q: "How do I save the invoice as a PDF?", a: "Tap Save as PDF. In the print window, set the printer to Save as PDF. On an iPhone, tap Share in that window, then Save to Files." },
    { q: "Does this tool add GST?", a: "No. It adds no tax and states no tax rate. If you are registered, type your GSTIN and ask your CA which rate applies to you." },
    { q: "What should a trainer invoice show?", a: "Your name, the client's name, an invoice number, the date, the classes with their rate, the total and how to pay." },
    { q: "Is this an app I have to install?", a: "No. It is a page that runs in your browser, on your phone or laptop. Gymbo itself is a separate app, with an iPhone app and a web version." },
    { q: "Can Gymbo keep my clients and payments so I do not retype them?", a: `Yes. In Gymbo you record each payment against a client's classes, and you can export a client's records as a PDF or CSV file. Adding clients and recording payments need Pro: ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year. New web sign-ups get 30 days of Pro free with no card.` },
  ],
  related: [
    { href: "/tools/payment-reminder/", label: "Payment reminder message generator" },
    { href: "/fee-reminders/", label: "Fee reminders for personal trainers" },
    { href: "/gym-fees-app/", label: "Gym fees app for personal trainers" },
    { href: "/session-pack-tracker/", label: "Session pack tracker" },
    { href: "/tools/client-measurement-sheet/", label: "Client measurement and progress sheet" },
    { href: "/tools/session-price-calculator/", label: "Session price calculator" },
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
    { q: "Is the message I type saved anywhere?", a: "No. The message is built in your browser and nothing you type into the reminder is stored or sent." },
  ],
  related: [
    { href: "/tools/invoice-generator/", label: "Invoice generator for personal trainers" },
    { href: "/fee-reminders/", label: "Fee reminders for personal trainers" },
    { href: "/guide/take-payments-upi-personal-trainer/", label: "Take payments by UPI" },
    { href: "/tools/client-measurement-sheet/", label: "Client measurement and progress sheet" },
    { href: "/tools/session-price-calculator/", label: "Session price calculator" },
    { href: "/gym-fees-app/", label: "Gym fees app for trainers" },
  ],
};

// gm-c9g.1: free client session tracker (Google Sheet + xlsx). Copy by content, pm READ OK
// 11 Dec (growth/pm session-tracker/copy-gm-c9g.1.md); keep tools/client-session-tracker/index.html in sync.
export const TRACKER_TOOL: ToolDef = {
  slug: "client-session-tracker",
  title: "Free client session tracker for personal trainers",
  dek: "This is a free sheet for personal trainers who track clients by hand. It works like a punch card for every client, with the sums done for you.",
  faq: [
    { q: "Is the sheet free?", a: "Yes. Copy it or download it at no cost. Google asks you to sign in to make a copy, and the Excel file needs no account. The copy is yours to edit." },
    { q: "Does it work on my phone?", a: "Yes. Your copy opens in the Google Sheets app, and the .xlsx file opens in Excel. Adding rows on a small screen takes more taps than on a laptop." },
    { q: "How is this different from the Gymbo app?", a: `The sheet counts what you type into it. Gymbo is an app for independent personal trainers: punch a class in a couple of taps, and balances update themselves. Gymbo is free to start, and Pro is ₹${PRICE_MONTHLY_INR} a month.` },
  ],
  related: [
    { href: "/tools/session-punch-card/", label: "Free session punch card for personal trainers" },
    { href: "/session-pack-tracker/", label: "Session pack tracker" },
    { href: "/tools/payment-reminder/", label: "Payment reminder message generator" },
    { href: "/tools/client-measurement-sheet/", label: "Client measurement and progress sheet" },
    { href: "/tools/session-price-calculator/", label: "Session price calculator" },
  ],
};

/** The five tabs, as the intro lists them (content owns the words). */
export const TRACKER_TABS: { name: string; what: string }[] = [
  { name: "How to use", what: "four short steps inside the sheet." },
  { name: "Clients", what: "name, phone (optional), sessions in the pack, pack price in rupees and start date." },
  { name: "Sessions", what: "one row for each class, with the date, the client and Punched (Yes or No). Only Yes counts against the pack." },
  { name: "Payments", what: "date paid, client, amount in rupees, mode (UPI or cash) and the next due date." },
  { name: "Summary", what: "sessions in the pack, sessions used, sessions left, amount paid and amount due for each client. You never type here; formulas fill it in." },
];

/** Steps: bold lead + rest (content owns the words). */
export const TRACKER_STEPS: { lead: string; rest: string }[] = [
  { lead: "Add your clients.", rest: "On the Clients tab, enter the sessions in each client's pack and the pack price. When a client renews, add a new row with the same name, the new sessions and the new price." },
  { lead: "Punch each class.", rest: "After a session, add a row on the Sessions tab with the date and the client, and set Punched to Yes." },
  { lead: "Record each payment.", rest: "Add UPI or cash payments on the Payments tab. The Summary tab then shows who has sessions left and who owes you." },
];

/** Google Sheets /copy link: nyx Drive, anyone-with-link viewer (pm, gm-c9g.1 12:35Z). Empty hides the button. */
export const TRACKER_SHEET_COPY_URL = "https://docs.google.com/spreadsheets/d/14FuE7EJ2eniNv0KNgvZTZAfxU8Haz6TuVPeEuQNbNc0/copy";
export const TRACKER_XLSX_URL = "/downloads/gymbo-client-session-tracker.xlsx";

// gm-c9g.10: session punch card generator. Copy by content, pm ACCEPTED 11 Dec
// (growth/pm/growth/punch-card/copy-gm-c9g.10.md); keep tools/session-punch-card/index.html JSON-LD in sync.
export const PUNCH_TOOL: ToolDef = {
  slug: "session-punch-card",
  title: "Free session punch card for personal trainers",
  dek: "Type in your client's pack size, price in rupees and expiry date, then print the card or send it as a picture. One box for each session, with the last 3 marked as a reminder to renew. Nothing you type into the card leaves this page.",
  faq: [
    { q: "Is it free?", a: "Yes. No sign-up needed to use it. The card is made in your browser, and nothing you type into the card is stored or sent." },
    { q: "How do I print it?", a: "Tap Save as PDF and print on A4 paper. To share it on a phone, tap Save as PNG and send the picture." },
    { q: "Can I track all my clients in one place?", a: `Yes. Use the free client session tracker sheet, which counts sessions left and amount due for every client. Or use Gymbo, an app for independent personal trainers: punch a class in a couple of taps, and balances update themselves. Gymbo is free to start, and Pro is ₹${PRICE_MONTHLY_INR} a month.` },
  ],
  related: [
    { href: "/tools/client-session-tracker/", label: "Client session tracker sheet" },
    { href: "/tools/payment-reminder/", label: "Payment reminder message generator" },
    { href: "/tools/invoice-generator/", label: "Invoice generator for personal trainers" },
    { href: "/tools/client-measurement-sheet/", label: "Client measurement and progress sheet" },
    { href: "/tools/session-price-calculator/", label: "Session price calculator" },
    { href: "/attendance-app-for-trainers/", label: "Attendance app for trainers" },
  ],
};

/** Steps: bold lead + rest (content owns the words). */
export const PUNCH_STEPS: { lead: string; rest: string }[] = [
  { lead: "Fill in the pack.", rest: "Client name, sessions in the pack, price in rupees, start date and expiry date." },
  { lead: "Save the card.", rest: "Save it as a PDF to print on A4, or as a PNG to send on WhatsApp." },
  { lead: "Punch each session.", rest: "Tick a box after each class. When you reach the marked boxes, 3 or fewer sessions are left and it is time to talk about the next pack." },
];

/** Card and button strings for the punch card tool. Not in content's file: landing's wording, content to review. */
export const PUNCH_COPY = {
  cardTitle: "Session pack",
  clientPlaceholder: "Client name",
  renewLine: (k: number) => (k === 1 ? "Marked box: the last session. Time to renew." : `Marked boxes: ${k} or fewer sessions left. Time to renew.`),
  privacyLine: "Nothing you type into the card is saved or sent.",
  sharedStatus: "Card shared.",
  savedStatus: "Card saved as a PNG.",
  failedStatus: "Could not make the PNG. Try Save as PDF.",
  trackerPointer: "Want every client's sessions and payments in one place?",
  trackerLinkText: "Get the free client session tracker sheet.",
  gymboLine: "Gymbo is an app for independent personal trainers: punch a class in a couple of taps, and balances update themselves.",
};

// gm-inh.5 wave 1. Copy by content, verbatim (growth/pm free-tools/tool-copy-gm-inh.5.2.md, pm rulings 13 Dec);
// keep each tools/<slug>/index.html meta + FAQPage JSON-LD in sync.
const PRO_PRICES = `₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year, including GST.`;

export const MEASURE_TOOL: ToolDef = {
  slug: "client-measurement-sheet",
  title: "Client body measurement and progress sheet",
  dek: "Type a client's measurements by date. Get the change since the first entry, a chart and a sheet to send them.",
  faq: [
    { q: "What should I measure?", a: "Weight, chest, waist, hips, arm and thigh cover most training plans. Fill the ones you track and leave the rest blank." },
    { q: "How often should I measure a client?", a: "Pick a fixed gap, such as every 4 weeks, and measure at the same time of day with the same tape." },
    { q: "Can I use inches?", a: "Yes. Choose inch at the top. Weight stays in kg." },
    { q: "Where do the entries go?", a: "Nothing you type into the sheet is sent. With Save on this phone ticked, entries stay in this browser. Otherwise they are gone when you close the page." },
  ],
  related: [
    { href: "/tools/client-session-tracker/", label: "Free client session tracker" },
    { href: "/session-pack-tracker/", label: "Session pack tracker" },
    { href: "/tools/session-punch-card/", label: "Free session punch card" },
  ],
};

export const MEASURE_COPY = {
  name: "Client name (optional)",
  unit: "Length unit",
  date: "Date",
  columns: { weight: "Weight", chest: "Chest", waist: "Waist", hips: "Hips", arm: "Arm", thigh: "Thigh", fat: "Body fat %" },
  fatField: "Body fat % (optional)",
  addDate: "Add a date",
  tableNote: "Up to 8 dates. Leave a box blank if you did not measure it.",
  keep: "Save on this phone",
  keepLine: "Saved on this phone only. Nothing is sent. Untick it to remove the saved entries.",
  clear: "Clear saved entries",
  heading: "Progress sheet",
  change: "Change",
  chartPicker: "Chart shows",
  chartHeading: (measure: string) => `${measure} over time`,
  empty: "Add a date and one measurement to see the sheet.",
  oneEntry: "Add a second date to see the change and the chart.",
  swipe: "Swipe the sheet to see all columns.",
  privacyLine: "Nothing you type into the sheet is sent. The email form below is separate and sends none of it.",
  gymboLine: `Gymbo keeps each client's weight, body fat and measurements over time. Tracking clients is part of Pro, ${PRO_PRICES}`,
  // Not in content's file: landing's wording, content to review.
  badFigure: "Type a number, like 72.5.",
  sharedStatus: "Sheet shared.",
  savedStatus: "Sheet saved as a PNG.",
};

export const PRICE_TOOL: ToolDef = {
  slug: "session-price-calculator",
  title: "Personal trainer session price calculator",
  dek: "Enter the income you want and your costs. Get the rate per session, pack prices and a price card for clients.",
  faq: [
    { q: "How do I set a per-session rate?", a: "Add the income you want to your monthly costs, divide by the paid sessions you expect, then allow for the gym's share." },
    { q: "Should a bigger pack be cheaper per session?", a: "Many trainers give a small discount on longer packs. Try a discount and check the per-session price on the card." },
    { q: "Do I need to add GST?", a: "That depends on your registration. Ask your accountant, then type your rate here or leave it blank." },
    { q: "Is my income shown to clients?", a: "No. The price card shows only packs, sessions, prices and the GST line you typed." },
  ],
  related: [
    { href: "/session-pack-tracker/", label: "Session pack tracker" },
    { href: "/tools/invoice-generator/", label: "Free invoice generator" },
    { href: "/tools/session-punch-card/", label: "Free session punch card" },
  ],
};

export const PRICE_COPY = {
  income: { label: "Monthly income you want (₹)", help: "What you want to keep each month after the costs below." },
  sessions: { label: "Sessions a week", help: "Sessions you expect to coach in a normal week." },
  costs: { label: "Monthly costs (₹)", help: "Floor fee, travel, equipment." },
  share: { label: "Gym's share % (optional)", help: "The part of each session fee the gym keeps." },
  cancel: { label: "Expected cancellations % (optional)", help: "Sessions that will not happen and will not be paid." },
  packs: { label: "Pack sizes", help: "Sessions in each pack. Starts at 8, 12 and 24." },
  discount: { label: "Discount % (per pack)", help: "Off the single-session rate." },
  gst: { label: "GST % (optional)", help: "Type your rate if you charge GST. Leave blank if you do not." },
  packColumn: "Sessions",
  discountColumn: "Discount %",
  gstChoice: "GST choice",
  gstIncluded: "Price includes GST",
  gstOnTop: "GST added on top",
  resultHeading: "Your rate per session",
  resultLine: (rate: string) => `${rate} per session`,
  working: (income: string, costs: string, paid: number, gstIncluded: boolean) =>
    `(${income} + ${costs}) ÷ ${paid} paid sessions a month, then adjusted for the gym's share, ${gstIncluded ? "GST added, " : ""}rounded up to ₹10.`,
  weeksNote: "Counted as 4 weeks a month.",
  cardHeading: "Training packs",
  packName: (n: number) => `${n}-session pack`,
  packLine: (n: number, price: string, per: string) => `${n} ${n === 1 ? "session" : "sessions"}, ${price} (${per} per session)`,
  gstLineIncluded: (rate: number) => `Price includes ${rate}% GST`,
  gstLineOnTop: (rate: number) => `${rate}% GST extra`,
  cardNote: "The card does not show your income, costs or the gym's share.",
  empty: "Enter your income and sessions a week to see your rate.",
  zeroSessions: "Sessions a week must be above 0.",
  over100: "Enter a number below 100.",
  privacyLine: "Nothing you type into the calculator is sent. The email form below is separate and sends none of it.",
  gymboLine: `Gymbo keeps each client's class packs and counts the classes left. Class packs are part of Pro, ${PRO_PRICES}`,
};

export const TOOLS: ToolDef[] = [INVOICE_TOOL, REMINDER_TOOL, TRACKER_TOOL, PUNCH_TOOL, MEASURE_TOOL, PRICE_TOOL];
