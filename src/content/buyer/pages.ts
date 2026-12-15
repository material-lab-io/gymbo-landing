// gm-cz1.13 batch 1: buyer-search pages at the site root (/pricing/, /session-pack-tracker/,
// /fee-reminders/). Copy: gymbo_gtm pm growth/pages-batch1 (gm-cz1.3), with the 10 Dec truth
// fixes on the bead (iPhone app live, approved Free line, WhatsApp reminder templates line,
// renewal trigger "3 or fewer classes"). Rendered by ArticlePage; served <title>/<meta> and the
// FAQPage JSON-LD live in each page's static <slug>/index.html (check-jsonld-sync keeps them equal).
// No trial line on these pages (pm ruling 8 Dec 12:5xZ, until gy-d3ovrn (c) closes).
import type { Post } from "../blog/posts";
import {
  PRICE_FREE_INR,
  PRICE_MONTHLY_INR,
  PRICE_ANNUAL_INR_DISPLAY,
  PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR,
  ANNUAL_SAVINGS_PERCENT,
  PRICING_FREE_LINE,
  PRICING_PAYMENT_LINE,
  TRIAL_LINE,
  NO_PAYMENT_LINE,
  RUNS_IN_BROWSER_LINE,
  IPHONE_LIVE_LINE,
  ANDROID_SOON_LINE,
  HERO_SMALL_PRINT,
} from "../../lib/trialAccess";
import { PRICING_INDIA_PAGES, PRICING_INDIA_RELATED } from "./pricing-india";
import { inrFromUsd, USD_INR, FX_ASOF_DISPLAY } from "../../lib/fx";

const PRO_PRICE_SENTENCE = `Pro is ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year`;

const pricing: Post = {
  slug: "pricing",
  title: "Gymbo pricing for personal trainers",
  dek: `Start free. ${PRO_PRICE_SENTENCE}, including GST.`,
  date: "2026-12-10",
  metaTitle: `Gymbo pricing for personal trainers: Free, ₹${PRICE_MONTHLY_INR}/month, ₹${PRICE_ANNUAL_INR_DISPLAY}/year`,
  metaDescription: `Start free, no payment needed. ${PRO_PRICE_SENTENCE}, GST included.`,
  faq: [
    { q: "Is Gymbo free, and what do I get without paying?", a: `Yes. Sign up and you can view your clients' records and export them as PDF or CSV, for as long as you like. Adding clients, punching classes and recording payments need Pro, which is ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year, GST included. New web sign-ups also get 30 days of Pro free.` },
    { q: "Do I need a card to start the 30 days?", a: "No. Sign up on the web and the 30 days of Pro start without any payment details. You only meet a payment step if you choose to subscribe during the trial. Then Razorpay takes ₹5 from your card or UPI to set it up and refunds it. Your first Pro payment is on the day the trial ends." },
    { q: "What happens after the 30 days?", a: "Your account moves to the Free plan unless you subscribed to Pro. On Free you can still sign in, view your clients' records and export them. Adding clients, punching classes and recording payments need Pro again. The trial is once per account." },
    { q: "Is GST extra?", a: "No. Prices include GST." },
    { q: "Does Gymbo message my clients?", a: "No. Gymbo does not send messages to your clients. Your clients download nothing and pay nothing to Gymbo. You punch the class and they train. If you want to ask a client for payment, Gymbo makes a PDF statement with your name on it, and you send it yourself, the way you already talk to that client." },
    { q: "Can I cancel anytime, and will I lose my records?", a: "Yes. On the web, cancel in Settings whenever you like, and Pro stays until the end of the period you paid for. On iPhone, cancel in your Apple ID subscriptions. Your records stay in your account on the Free plan, and you can export them as PDF or CSV. To delete your account and your data, open Settings, then Account, at app.getgymbo.com. Delete my account can be undone for 30 days. Permanently delete now does not wait." },
    { q: "Does it work on Android?", a: "Gymbo runs in your Android browser, on your phone or laptop, with nothing to install. There is an iPhone app on the App Store. The Android app is coming soon, and until then the browser version does the same job. Pro is paid on the web with Razorpay, so you can subscribe from an Android browser too." },
  ],
  bodyMd: `${TRIAL_LINE}

| Plan | Price | What to know |
|---|---|---|
| Free | ₹${PRICE_FREE_INR} | ${PRICING_FREE_LINE} |
| Pro monthly | ₹${PRICE_MONTHLY_INR} a month | Pay month by month. |
| Pro yearly | ₹${PRICE_ANNUAL_INR_DISPLAY} a year | Works out to ₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR} a month. Save ${ANNUAL_SAVINGS_PERCENT}%. |

Pro adds: add clients, punch classes, record payments, class packs, workouts, your brand.

${NO_PAYMENT_LINE} ${PRICING_PAYMENT_LINE}

${RUNS_IN_BROWSER_LINE} ${IPHONE_LIVE_LINE} ${ANDROID_SOON_LINE}`,
};

// gm-inh.28.1: copy gymbo_gtm content, pm-approved 13 Dec (gm-inh.28). Seven buyer pages became five:
// /session-tracker/ and /trainer-crm/ 301 to their siblings (public/_redirects).
const PAGE_END_LINE = HERO_SMALL_PRINT;
const CTA_LINE = `Free to sign up, view and export records. ${PRO_PRICE_SENTENCE} including GST, and adds clients, classes and payments.`;

/** A real app screen inside the article body: the freshness-gated gallery derivatives of one master. */
function screen(slug: string, alt: string, caption: string): string {
  const base = `/screens/gallery/${slug}`;
  return `<figure class="app-screen"><img src="${base}.png" srcset="${base}-360.webp 360w, ${base}-540.webp 540w, ${base}-720.webp 720w" sizes="260px" width="540" height="1174" loading="lazy" decoding="async" alt="${alt}"><figcaption>${caption}</figcaption></figure>`;
}

const sessionPackTracker: Post = {
  slug: "session-pack-tracker",
  title: "Session pack tracker for personal trainers",
  dek: "Gymbo keeps each client's session count. You punch a class after you coach it, and the pack balance updates.",
  date: "2026-12-14",
  ctaLine: CTA_LINE,
  metaTitle: "Session and class pack tracker for personal trainers | Gymbo",
  metaDescription: "Punch each session, see classes left in every pack and check each client's class history with payments. Start free in your browser.",
  faq: [
    { q: "Is a session the same as a class in Gymbo?", a: "Yes. Gymbo calls each one a class." },
    { q: "Can I settle a dispute about how many sessions are left?", a: "Open the client's history. It lists the date of each class, the classes bought and the total paid." },
    { q: "Do my clients need an app?", a: "No. You punch the class and your clients just train." },
  ],
  bodyMd: `## How it works

1. Add a client and the class pack they bought.
2. Punch each class after you coach it.
3. Open the client's history to see every class by date, and every payment.
4. Watch for clients with 3 or fewer classes left: they are due to renew.

<div class="app-screens">${screen("dashboard", "Gymbo client card showing 3 of 10 classes used", "The punch card: 3 of 10 classes used.")}${screen("payments", "Gymbo client history listing class dates and payments for one client", "The client's history. Filter it to classes or payments.")}</div>`,
};

const feeReminders: Post = {
  slug: "fee-reminders",
  title: "Fee reminders for personal trainers",
  dek: "Ask for a fee with the record in your hand. Gymbo shows who owes you, and you send the statement and the message yourself.",
  date: "2026-12-14",
  ctaLine: CTA_LINE,
  metaTitle: "Fee reminders for personal trainers, with statements | Gymbo",
  metaDescription: "See who owes you, export a PDF or CSV statement and send it yourself on WhatsApp. Gymbo does not message your clients.",
  faq: [
    { q: "Does Gymbo send reminders automatically?", a: "No. You decide when to ask and you send the message." },
    { q: "Can the statement carry my brand?", a: "Yes. With Pro, put your logo or brand name on your PDF statements." },
    { q: "Can I export on the free plan?", a: "Yes. Free lets you view and export your records." },
  ],
  bodyMd: `## How to ask for a payment

1. Check what the client owes.
2. Open Export and choose this month, 3 months, 6 months or all time.
3. Pick PDF to send, or CSV for your own sheet, and tap Generate.
4. Send it on WhatsApp with a short message. Gymbo has ready reminder templates.

${screen("export", "Gymbo export screen with date range and PDF or CSV format", "A statement for one client, as PDF or CSV.")}

## A message you can copy

"Hi [name], here is my statement of your classes and payments. The amount due is ₹[amount]. Please pay by [date]. Thank you."

[Write one for classes running low, due today or overdue](/tools/payment-reminder/)`,
};

const gymFeesApp: Post = {
  slug: "gym-fees-app",
  title: "Gym fees app for personal trainers",
  dek: "Gymbo is a fees register for a trainer's own clients. Each payment is tied to classes, so money and sessions stay in one record.",
  date: "2026-12-14",
  ctaLine: CTA_LINE,
  metaTitle: "Gym fees app for trainers: record cash and UPI | Gymbo",
  metaDescription: "Record each client's cash and UPI fees against their class pack, with the rate per class and any discount. For independent trainers.",
  faq: [
    { q: "Is this for gym owners?", a: "No. Gymbo is for independent trainers who coach their own clients." },
    { q: "Does Gymbo collect the fees?", a: "No. Clients pay you by cash or UPI and you record it. Gymbo never touches your money." },
    { q: "Can I see what came in this month?", a: "Yes. Gymbo shows this month's total and what each client owes or has left." },
  ],
  bodyMd: `## How to record a fee

1. Open the client. You see classes left and cost per class.
2. Pick one of your packs, or type the amount.
3. Set the rate per class and switch on a discount if you gave one.
4. Tap Record. It joins the client's history.

${screen("log-payment", "Gymbo Record Payment screen with amount, class packs and discount", "Recording a payment: classes left, amount, pack and discount.")}

${PAGE_END_LINE}`,
};

const attendanceApp: Post = {
  slug: "attendance-app-for-trainers",
  title: "Attendance app for personal trainers",
  dek: "Your day's classes sit on one screen. Punch each one when it ends, and it shows as done.",
  date: "2026-12-14",
  ctaLine: CTA_LINE,
  metaTitle: "Attendance app for personal trainers | Gymbo",
  metaDescription: "Set weekly slots, mark each class done and see attendance and no-shows for every client. Your clients install nothing. Start free.",
  faq: [
    { q: "Is this a gym attendance system?", a: "No. It is for independent trainers who mark their own clients' classes." },
    { q: "What about no-shows?", a: "Each client's record counts them. What you charge for one is your rule." },
    { q: "Can I show a client their attendance?", a: "Yes. Export it as a PDF or CSV file and send it to them." },
  ],
  bodyMd: `## How it works

1. Set each client's weekly time slots.
2. Open Schedule and pick Day, 3-day, Week or Month.
3. Punch the class when it ends. It is marked Done and the balance drops by one.
4. Add a one-off class with Schedule class.

${screen("schedule", "Gymbo day schedule with classes marked Done", "One day's classes, with the finished ones marked Done.")}

${PAGE_END_LINE}`,
};

const clientManagementApp: Post = {
  slug: "client-management-app-for-trainers",
  title: "Client management app for personal trainers",
  dek: "One record per client, so nothing about them lives only in a WhatsApp chat or a diary.",
  date: "2026-12-14",
  ctaLine: CTA_LINE,
  metaTitle: "Client management app for personal trainers | Gymbo",
  metaDescription: "A trainer CRM for one-person businesses: each client's classes, payments, schedule, progress and notes on one record. Start free.",
  faq: [
    { q: "Is Gymbo a CRM?", a: "It does the client side of one: records, schedule, classes and payments. It does not run sales pipelines." },
    { q: "Can I save where a class happens?", a: "Yes. Save a class location and open directions from it." },
    { q: "Do my clients need to download anything?", a: "No. You punch the class and your clients just train." },
  ],
  bodyMd: `## How it works

1. Add clients from your phone's contacts, or type them in.
2. Set each client's pack, fee and weekly time slots.
3. Open a client to see classes left, attendance, no-shows, last class and pack size.
4. Use the Schedule, Progress and Notes tabs for the rest.

${screen("balances", "Gymbo client record with class balance, attendance and calendar", "One client's record.")}

## A CRM built for trainers

A sales CRM tracks leads. A trainer needs to know who trains when, what each client has left and who owes money. With Pro you can also share a profile card with a QR code that opens your WhatsApp or website.

## Plan their training too

Build workouts from a template library and assign them. Share a workout as a link the client opens without signing in, and track how closely each client follows the plan.

${PAGE_END_LINE}`,
};

// gm-705.23: copy = growth pm draft online-personal-training-software-india (checked, 15 Dec 2026). Fixes against the live Free plan:
// Free is "view and export records" (adding clients needs Pro), and 'GST included' is left off until compliance rules.
const onlinePersonalTrainingSoftware: Post = {
  slug: "online-personal-training-software",
  title: "Online personal training software in India: what to look for, and where Gymbo fits",
  dek: "An independent trainer in India often coaches in person and online in the same week. Monday is a client's flat, Wednesday is a park, Friday is a video check-in and a workout sent over WhatsApp. Software for that mix has to do two jobs: deliver training, and keep the books on classes and payments. Most tools do the first well. Few do the second the way Indian trainers need it.",
  date: "2026-12-15",
  ctaLine: `Free to sign up, view and export records. ${PRO_PRICE_SENTENCE}, and adds clients, classes and payments.`,
  metaTitle: "Online personal training software in India | Gymbo",
  metaDescription: "What online personal training software in India must do, how Gymbo, Trainerize, TrueCoach and Everfit compare on price and fit, and when Gymbo is not the right pick.",
  faq: [
    { q: "Who is this page for?", a: "Independent personal trainers in India who work alone, coach some clients in person and some online, and run the business from a phone. If you manage a gym with a front desk, this page is not for you." },
    { q: "Does Gymbo send reminders to my clients?", a: "No. Your clients download nothing, and you send reminders yourself on WhatsApp: Gymbo does not message your clients." },
    { q: "Is there a Gymbo app for Android?", a: "Android app coming soon: until then Gymbo runs in your Android browser." },
  ],
  bodyMd: `## Who this page is for

Independent personal trainers in India who work alone, coach some clients in person and some online, and run the business from a phone. If you manage a gym with a front desk, this page is not for you.

## What the software must do

- **Track classes per client.** Each client has a count of classes bought and classes taken. Online or in person, the number left must be visible.
- **Show who owes you.** Payments come in by UPI and cash, often late. You need a balance per client, not a search through chat history.
- **Deliver workouts.** Build a plan, assign it, see whether the client followed it.
- **Show progress.** Before and after photos, plus how closely a client follows the plan.
- **Look like your business.** A statement with your name on it when you ask for payment.
- **Price in rupees.** A tool priced per client in dollars adds currency conversion to every month's bill.

## What Gymbo does

Gymbo is an app for one trainer's books and training plans. It runs in a browser and on iPhone. Android is coming soon; until then it runs in your Android browser.

- Punch a class and the client's balance drops. See classes left, client by client.
- Record cash and UPI payments. Gymbo keeps the running balance and never touches your money.
- See what came in this month and what each client owes.
- Build workouts from templates, assign them, and share a workout as a link your client opens without signing in.
- Compare a client's before and after photos side by side.
- Send a client their statement to ask for payment. With Pro, your logo or brand name goes on it.
- Export attendance and payment records as PDF or CSV.

Your clients download nothing. You send reminders yourself on WhatsApp: Gymbo does not message your clients.

**Price.** Free is free to start: you sign up, view your records and export them. Punching classes and recording payments need Pro, which is ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year (₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR} a month). Pro is paid on the web with Razorpay. Source: [Gymbo pricing](/pricing/), read 15 December 2026.

## Gymbo next to three tools trainers name

All three competitors are built around coaching delivery for clients you may never meet. Facts below come from each company's own public pricing page, read 15 December 2026. We did not test these products.

| | Gymbo | Trainerize | TrueCoach | Everfit |
|---|---|---|---|---|
| Built around | One trainer's classes, payments and workouts | Coaching clients, plus gyms at higher tiers | Programming and tracking for coaches | Online training and programming |
| Prices shown in | Rupees | US dollars | US dollars | US dollars |
| Lowest paid price on the page | ₹${PRICE_MONTHLY_INR} a month, or ₹${PRICE_ANNUAL_INR_DISPLAY} a year | $10 a month (Grow, up to 2 clients) | $26.34 a month (Starter, 5 active clients) | $19 a month (Pro, 5 clients) |
| How price grows | Flat for Pro | By client count: Pro from $25 a month for 5 clients | By client count: Standard $57.99 for 20, Pro $136.99 for 50 | By client count: $29 for 10, $49 for 20 |
| Free option | Free: records and export, no punching or payments | Free plan: 1 coaching client | Not free. 14-day trial, no credit card | Starter: free for up to 5 clients |
| Apps | Web and iPhone. Android coming soon | iOS and Android | iOS, Android and web | Coach and client apps on iOS and Android |
| Client app for your clients | No. Clients get a workout link | Yes | Yes | Yes |
| Per-client class count and UPI/cash balance | Yes | Not on the pricing page | Not on the pricing page | Not on the pricing page |

Notes on the table. Trainerize source: trainerize.com/pricing. TrueCoach source: truecoach.co/pricing, where the billing basis behind the monthly figures is not labelled in the text we read. Everfit source: everfit.io/pricing, which shows a lower annual figure ($16) beside the $19 monthly one. We found no rupee pricing or UPI on any of the three pages. "Not on the pricing page" means we did not find it there, not that the product lacks it. Check each vendor before you decide.

## A walkthrough you can check

Add a client with a pack of 10 classes. Punch a class on Monday and the count reads 9 left. Record a ₹2,000 UPI payment and the balance updates. The home screen then shows what came in this month and who owes you. The [Gymbo home page](/) shows these screens.

${screen("balances", "Gymbo client record with class balance, attendance and calendar", "One client's record.")}

For the wider picture on trainers in India, our research report estimates 28,000 to 44,000 independent trainers and labels each figure as verified or estimated: [The State of India's Independent Personal Trainers, 2026](/research/state-of-indias-independent-trainers-2026/).

## Where Gymbo is not the right pick

- **You want a client app with your branding.** Gymbo gives clients a workout link, not an app.
- **You coach fully online and sell programs at scale.** Video libraries, habit tracking, meal plans and in-app messaging are what Trainerize, TrueCoach and Everfit are built for.
- **You want automatic reminders.** Gymbo does not send them.
- **You run a gym, a studio or a team.** Gymbo is for one trainer.
- **Your clients are mostly outside India and pay by card.** Gymbo records cash and UPI.
- **You need an Android app today.** It is coming soon. The browser version works on Android now.

## Start free

Create an account at getgymbo.com and look at your records. When you are ready to punch classes and record payments, Pro is ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year.`,
};


// gm-705.42 batch 3, SHIP 1: copy = growth pm pool-15dec/gm-705.37/01-free-personal-trainer-software.md (editor-checked, 15 Dec 2026).
// Rupees at the nearest 50 (src/lib/fx.ts). Compliance reads the trial and Free wording.
const freePersonalTrainerSoftware: Post = {
  slug: "free-personal-trainer-software",
  title: "Free personal trainer software: what you get, and what stops",
  dek: `Gymbo's Free plan lets you sign up, view your records and export them. Adding clients, punching classes and recording payments need Pro, at ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year. New web sign-ups get 30 days of Pro free with no card.`,
  date: "2026-12-15",
  ctaLine: CTA_LINE,
  metaTitle: "Free personal trainer software: what stays free | Gymbo",
  metaDescription: "What stays free in Gymbo, what needs Pro, and how four other trainer apps compare on free plans and trials. Read 15 December 2026.",
  faq: [
    { q: "Is there free personal trainer software for India?", a: "Yes. Gymbo is free to sign up, view and export. Everfit Starter is free for up to 5 clients and Trainerize Free for 1, and both price their paid plans in US dollars." },
    { q: "What is free in Gymbo?", a: `Signing up, viewing your records and exporting them. Adding clients, punching classes and recording payments need Pro: ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year.` },
    { q: "What happens when the 30 days end?", a: "You can still see and export your records. Adding clients, punching classes and recording payments need Pro." },
    { q: "Do I need a card for the Gymbo trial?", a: "No. New web sign-ups get 30 days of Pro free with no card." },
    { q: "Is a spreadsheet enough?", a: "For a few clients, often yes. Our free session tracker does the sums. With many packs and payments, adding it up by hand takes longer than a tool would." },
  ],
  bodyMd: `## What is free in Gymbo

| | Free | Pro (30 days free for new web sign-ups, no card) |
|---|---|---|
| Sign up | Yes | Yes |
| View your records | Yes | Yes |
| Export your records as PDF or CSV | Yes | Yes |
| Add clients | No | Yes |
| Punch classes | No | Yes |
| Record payments | No | Yes |
| Price after the trial | Free | ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year, GST included |

After 30 days, adding clients, punching classes and recording payments stop until you choose Pro. Your records stay visible and exportable. Gymbo has no client app and does not message your clients, so you send each reminder yourself.

## How five free plans compare

Read from each vendor's own pricing page on 15 December 2026.

| | Free plan | Free trial | Read at |
|---|---|---|---|
| Gymbo | View and export only | 30 days of Pro, no card | getgymbo.com/pricing |
| Trainerize | 1 client, mobile app, workout programs, basic meal tracking and messaging | 30 days, no card | trainerize.com/pricing |
| Everfit | Starter, up to 5 clients | Free trial on paid plans, no card | everfit.io/pricing |
| TrueCoach | None listed | 14 days, no card | truecoach.co/pricing |
| My PT Hub | Lite, 1 client with a client app | 30 days, no card | mypthub.net/pricing |

Trainerize and Everfit price their paid plans in US dollars. At about ₹${USD_INR} to the dollar (open.er-api.com, ${FX_ASOF_DISPLAY}), Trainerize's cheapest paid plan, Grow at $9 a month billed yearly, is about ₹${inrFromUsd(9)}. If your clients will use an app, pick one of the rivals, because Gymbo has none.

## A free route with no software

These cost nothing and run in your browser. The tracker is a Google Sheet or an Excel file. Google asks you to sign in to make your own copy, and the Excel file needs no account.

- [Client session tracker](/tools/client-session-tracker/): a sheet that works like a punch card for each client.
- [Session punch card](/tools/session-punch-card/): set a pack size, price and expiry, then print the card or send it as a picture.
- [Invoice generator](/tools/invoice-generator/): add your UPI ID and save the invoice as a PDF.
- [Payment reminder message](/tools/payment-reminder/): fill in the amount and date, then copy the text for WhatsApp.
- [Session price calculator](/tools/session-price-calculator/) and [client measurement sheet](/tools/client-measurement-sheet/).

You add up balances yourself and keep one sheet per client. Gymbo does that once you are on Pro.

## Which free option to pick

- One client, coached by app: Trainerize Free or My PT Hub Lite.
- Up to 5 clients, coached online: Everfit Starter.
- In-person clients paid by UPI or cash, with packs and payments in one place: use Gymbo's 30 days, then choose Pro or stay on Free to view and export.
- A handful of clients and nothing to sign up for: the free tools above.

${PAGE_END_LINE}`,
};

// gm-705.42 batch 3, SHIP 3: copy = growth pm pool-15dec/gm-705.37/03-personal-trainer-booking-app.md (editor-checked, 15 Dec 2026).
// Competitor prices: Setmore, Calendly and Cal.com pricing pages read 15 Dec 2026, nearest 50 at the rate in src/lib/fx.ts.
const personalTrainerBookingApp: Post = {
  slug: "personal-trainer-booking-app",
  title: "A booking and scheduling app for personal trainers",
  dek: "Gymbo is the trainer's side of scheduling: your week, your repeating time slots and each client's class balance in one app. Clients cannot book themselves, so you still fix sessions with them by chat.",
  date: "2026-12-15",
  ctaLine: CTA_LINE,
  metaTitle: "Booking app for personal trainers: what Gymbo does",
  metaDescription: "Gymbo keeps your week, classes and balances in one place. Clients cannot book themselves. Here is how it compares with three booking tools.",
  faq: [
    { q: "Can my clients book sessions in Gymbo?", a: "No. You fix the session with them, then punch the class in Gymbo." },
    { q: "Can I set a repeating weekly slot?", a: "Yes. Slots repeat and show sorted by day." },
    { q: "Do I need a booking tool as well?", a: "Only if you want clients to choose slots online. Gymbo keeps the records either way, so you can use both." },
    { q: "Is it free?", a: `You can sign up, view and export for free. Pro costs ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year, and new web sign-ups get 30 days of Pro free.` },
    { q: "Does it work on Android?", a: "There is no Android app yet. Gymbo runs in your Android browser." },
  ],
  bodyMd: `## Who this is for

You fix sessions on WhatsApp, then try to remember who is coming when. You want the week in one place and the class count right. You do not need clients to pick their own slots.

## What Gymbo's schedule does

- You set time slots that repeat, sorted by day.
- Your week shows on one screen, and you tap to punch a class when it happens.
- You can save a class location and open directions from it.
- Each punch updates that client's balance, so you see who has classes left and who owes you.

## What it does not do

- Clients cannot book or pick a slot. There is no booking page and no client app.
- Gymbo does not message your clients. You send reminders yourself.

If clients must book online, use one of the tools below. If you fix sessions by chat and want the records straight, Gymbo fits.

## How Gymbo compares with three booking tools

Prices from each vendor's own pricing page, read 15 December 2026. Rupees at about ₹${USD_INR} to the dollar, rounded to the nearest ₹50.

| | Gymbo | Setmore | Calendly | Cal.com |
|---|---|---|---|---|
| Clients book themselves | No | Yes, from a booking page | Yes, from a booking page | Yes, from booking links |
| Tracks each client's class balance | Yes | Not listed on its pricing page | Not listed on its pricing page | Not listed on its pricing page |
| Free plan | Sign up, view and export | $0, up to 4 users | $0, one event type | $0, one user |
| Paid plan | Pro ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year | Pro $5 per user a month billed yearly (about ₹${inrFromUsd(5)}), $12 monthly (about ₹${inrFromUsd(12)}) | Standard $10 per seat a month billed yearly (about ₹${inrFromUsd(10)}) | Teams $12 per user a month billed yearly (about ₹${inrFromUsd(12)}) |
| Reminders | You send them | Email on Free and Pro, SMS on Pro | Automations and reminders on Standard | Email and SMS notifications on Free |

Sources: [Setmore pricing](https://www.setmore.com/pricing), [Calendly pricing](https://calendly.com/pricing), [Cal.com pricing](https://cal.com/pricing), [Gymbo pricing](https://getgymbo.com/pricing/).

## What Gymbo costs

Free lets you sign up, view and export your clients' records. Adding clients, punching classes and recording payments need Pro: ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year. New web sign-ups get 30 days of Pro free with no card. Gymbo runs as an iPhone app and on the web, and works in an Android browser.

See also: [how to schedule clients as a personal trainer](/guide/schedule-clients-personal-trainer/), which covers slots, cancellation rules and no-shows. This page covers what the app does.`,
};

export const BUYER_PAGES: Post[] = [pricing, sessionPackTracker, feeReminders, gymFeesApp, attendanceApp, clientManagementApp, onlinePersonalTrainingSoftware, freePersonalTrainerSoftware, personalTrainerBookingApp, ...PRICING_INDIA_PAGES];

export function buyerPageBySlug(slug: string): Post | undefined {
  return BUYER_PAGES.find((p) => p.slug === slug);
}

/** Related links per buyer page (only pages that are live in the same build). */
export const BUYER_RELATED: Record<string, { href: string; label: string }[]> = {
  ...PRICING_INDIA_RELATED,
  "free-personal-trainer-software": [
    { href: "/pricing/", label: "Gymbo pricing" },
    { href: "/session-pack-tracker/", label: "Session pack tracker" },
    { href: "/fee-reminders/", label: "Fee reminders for personal trainers" },
    { href: "/client-management-app-for-trainers/", label: "Client management app for trainers" },
    { href: "/tools/client-session-tracker/", label: "Client session tracker" },
    { href: "/alternatives/trainerize/", label: "Trainerize alternative" },
    { href: "/alternatives/everfit/", label: "Everfit alternative" },
    { href: "/alternatives/truecoach/", label: "TrueCoach alternative" },
    { href: "/alternatives/my-pt-hub/", label: "My PT Hub alternative" },
  ],
  "personal-trainer-booking-app": [
    { href: "/guide/schedule-clients-personal-trainer/", label: "How to schedule clients as a personal trainer" },
    { href: "/pricing/", label: "Gymbo pricing" },
    { href: "/client-management-app-for-trainers/", label: "Client management app for trainers" },
    { href: "/attendance-app-for-trainers/", label: "Attendance app for trainers" },
  ],
  pricing: [
    { href: "/", label: "Gymbo home" },
    { href: "/free-personal-trainer-software/", label: "Free personal trainer software: what stops" },
    { href: "/trainerize-pricing-india/", label: "Trainerize pricing in India" },
    { href: "/everfit-pricing-india/", label: "Everfit pricing in India" },
    { href: "/truecoach-pricing-india/", label: "TrueCoach pricing in India" },
    { href: "/fitbudd-pricing-india/", label: "FitBudd pricing in India" },
    { href: "/guide/how-much-to-charge-personal-trainer-india/", label: "How much to charge as a personal trainer in India" },
    { href: "/guide/take-payments-upi-personal-trainer/", label: "Take payments by UPI" },
  ],
  "session-pack-tracker": [
    { href: "/tools/session-punch-card/", label: "Session punch card" },
    { href: "/guide/personal-training-session-expiry/", label: "Do personal training sessions expire?" },
    { href: "/guide/personal-trainer-spreadsheet-vs-app/", label: "Personal trainer spreadsheet vs an app" },
  ],
  "fee-reminders": [
    { href: "/gym-fees-app/", label: "Gym fees app for personal trainers" },
    { href: "/guide/brand-personal-training-business-india/", label: "Brand your training business" },
  ],
  "gym-fees-app": [
    { href: "/fee-reminders/", label: "Fee reminders for personal trainers" },
    { href: "/guide/take-payments-upi-personal-trainer/", label: "Take payments by UPI" },
    { href: "/tools/invoice-generator/", label: "Invoice generator" },
  ],
  "attendance-app-for-trainers": [
    { href: "/guide/schedule-clients-personal-trainer/", label: "Schedule your clients" },
    { href: "/guide/client-no-show-policy-personal-trainer/", label: "Client no-show policy" },
  ],
  "online-personal-training-software": [
    { href: "/compare/trainerize-vs-everfit/", label: "Trainerize vs Everfit for trainers in India" },
    { href: "/alternatives/trainerize/", label: "Trainerize alternative for personal trainers in India" },
    { href: "/pricing/", label: "Gymbo pricing" },
    { href: "/session-pack-tracker/", label: "Session pack tracker" },
  ],
  "client-management-app-for-trainers": [
    { href: "/guide/get-organized-personal-trainer/", label: "Get organised as a personal trainer" },
    { href: "/guide/run-personal-training-business-india/", label: "Run a personal training business in India" },
    { href: "/online-personal-training-software/", label: "Online personal training software for trainers in India" },
  ],
};
