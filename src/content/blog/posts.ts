// Blog / content registry. Pure data (no JSX) so it can be imported by the app,
// by src/routes.ts (→ rollup inputs + sitemap), and by vite.config (→ RSS).
// Each post's body is markdown (rendered with `marked`); the FAQ drives BOTH the
// visible FAQ and the FAQPage JSON-LD, so they can't drift. Single H1 = `title`.
import { GYMBO_FREE_ROW, PRICE_MONTHLY_INR, PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR } from "../../lib/trialAccess";
import { inrFromUsd } from "../../lib/fx";

export interface FAQ {
  q: string;
  a: string;
}
// gm-3qg.4.1: page template blocks for comparison and buyer pages. All optional: a page that sets none
// renders as before. Copy rules: gymbo_gtm pm growth/templates/page-template-gm-3qg.4.md.
export interface ComparisonTable {
  caption: string;
  head: string[]; // column headings, the first one over the row labels
  rows: string[][]; // one fact per cell; an empty cell reads "Not listed on the pages we read"
  source?: string; // whose site, date read, currency or billing basis
}

/** Ships only with Kaushik's OK (gm-3qg.6): no page may set it until then. */
export interface Author {
  name: string;
  role: string;
  credential: string;
  photo: string;
  linkedin: string;
  updated: string; // ISO yyyy-mm-dd, the date the page's facts were last read
}

export interface Post {
  slug: string; // path segment under /blog/
  title: string; // the ONE on-page H1
  dek: string; // standfirst under the H1 (blog/alternatives). Guides leave this ""
  quickAnswer?: string; // /guide/ pillars: the 40-60w AEO answer, rendered as a callout under the H1
  date: string; // ISO yyyy-mm-dd
  metaTitle: string;
  metaDescription: string;
  bodyMd: string; // markdown body (no H1, no FAQ — those are rendered separately)
  ctaLine?: string; // gm-inh.28.1: the line under the Start free button (buyer pages)
  faq: FAQ[];
  takeaways?: [string, string, string, string, string]; // gm-3qg.4.1: "Key takeaways", above the table
  table?: ComparisonTable; // gm-3qg.4.1: between the takeaways and bodyMd
  author?: Author; // gm-3qg.4.1: above the FAQ's related links; off until gm-3qg.6
  captureBefore?: string; // gm-inh.26.1: heading in bodyMd that the email form sits above
}

const guideIndiaTrainers: Post = {
  slug: "how-india-independent-trainers-run-their-business",
  title: "how india's independent personal trainers run their business",
  dek: "Why the free WhatsApp-diary-UPI stack works for a while, and exactly where independent trainers in India watch it break.",
  date: "2026-06-23",
  metaTitle: "How India's Independent Personal Trainers Run Their Business | Gymbo",
  metaDescription:
    "Why independent personal trainers in India run their business on WhatsApp, a diary, and UPI, and the specific point where that free stack starts costing them money and hours.",
  faq: [
    {
      q: "What do personal trainers in India use to manage their clients?",
      a: "Many use a free stack: WhatsApp for scheduling and reminders, a paper diary for session counts and balances, and UPI (GPay/PhonePe) for payments, often with Instagram as the front door for new clients. It works for a small roster and tends to break down once you can no longer hold who's paid, who's owed, and who trained today in your head.",
    },
    {
      q: "At what point should a trainer move off WhatsApp and a diary?",
      a: "Often when admin starts taking time you would rather spend training and payments become hard to track. The signal: when you're no longer sure who's paid, who's owed, and who's down to their last session.",
    },
    {
      q: "Why not just use a spreadsheet?",
      a: "A spreadsheet adds structure but becomes its own manual job: you still do all the data entry and math, and it doesn't handle scheduling, reminders, or payments. A purpose-built tool makes each class a couple of taps and reconciles automatically.",
    },
    {
      q: "Are international coaching apps like Trainerize or TrueCoach good for Indian trainers?",
      a: "They're strong products but built for Western coaching economics: priced in USD for $50–150 sessions, with no UPI, no INR billing, no GST, and no WhatsApp. For an Indian independent trainer they're usually expensive and a workflow mismatch.",
    },
    {
      q: "How much should software for an independent trainer cost in India?",
      a: `It should be a small fraction of monthly income, well under ₹500/mo. A Trainerize Pro seat runs ₹${inrFromUsd(23)}+/mo on annual billing, a real cost against the ₹20,000–50,000/month a mid-career independent trainer typically clears. Gymbo is ₹${PRICE_MONTHLY_INR}/mo.`,
    },
  ],
  bodyMd: `## the short version

A lot of independent personal trainers in India run their business on three free tools: **WhatsApp, a paper diary, and UPI.** It works (genuinely well) until the admin starts eating real hours. Past that, the admin starts eating hours every week, payments slip through the cracks, and "client #23" becomes a different, harder job than "client #3" ever was.

This is the story of why that free stack works as long as it does, and the specific moment trainers we've talked to say it stops.

## the free stack: whatsapp + diary + upi

If you train clients independently in India, your business probably lives in:

- **WhatsApp**: scheduling, reminders, check-ins, "bhaiya class hai aaj?", progress photos, and the dreaded "payment pending hai."
- **A paper diary or notebook**: who trained, who's left, session counts, the running tally of who's paid.
- **UPI (GPay / PhonePe)**: how money actually moves.
- **Instagram**, often the front door: "DM me to train."

This stack is close to universal, and there's a good reason: it's free, everyone already uses it, and for a small roster it's genuinely good enough. No software to learn. No subscription. No friction.

The problem isn't that it's bad. The problem is that it has **no structure and no math.** Nothing adds up your balances for you. Nothing tells you who's down to their last session. Nothing reconciles the month. You do.

## the admin wall

In our conversations with independent trainers, the same pattern comes up again and again: the free stack stops keeping up once the admin gets heavy.

It's not a hard number; it depends on how many packages, rates, and schedules you're juggling, but the pattern is consistent. Below it, you can hold the whole business in your head and your diary. Above it, you can't, and the cracks show:

- You start a day not fully sure who's training and when.
- You're not certain who's paid for this month and who's running on credit.
- Month-end becomes an unpaid accounting job: scrolling three WhatsApp chats to reconstruct who owes what.
- A no-show costs you a real session fee, and you don't always catch it.

This is the wall the established independent trainer hits: enough clients to make good money, and enough admin to start drowning in it.

## why it's a tooling problem, not a discipline problem

It's tempting to read the wall as a personal failing: get more organized, try harder, keep a better diary. That's not what's actually going on.

**Clients, scheduling, payments, and programming** are four separate jobs that all live in your head and a notebook. The free stack handles each of these *separately* and informally. The moment they need to talk to each other ("she paid for 12, she's done 9, so 3 left, and her renewal is due"), you become the integration layer by hand, every time. That's the work that doesn't scale, and no amount of discipline changes how much of it there is.

## where the money actually leaks

Two leaks matter most once that integration work outgrows your head, and both are about payments:


- **No-shows and untracked sessions.** A missed or unlogged session is real money: a typical independent session in India runs ₹500–2,500. Miss a few a month across a full roster and it adds up to a meaningful chunk of income you never see.
- **Month-end disputes.** When the only record of "how many sessions are left" lives in your memory and a client's memory, you get the he-said-she-said at renewal time. It's awkward, it costs you goodwill, and sometimes it costs you the payment.

None of this is about not caring enough. You can't reconcile what was never structured.

## what changes past the wall

The instinct, once the wall hits, is to reach for a spreadsheet. It helps for a while, then becomes its own admin job, because you're still doing the entry and the math by hand. The Western coaching apps are the other instinct, but they're built for $50–150 sessions, priced in dollars, and have no UPI, no GST, no WhatsApp.

We've written the practical fix separately: [how to run a personal training business in India](/guide/run-personal-training-business-india/) walks through the five systems that replace the free stack, in order, without losing the few-taps simplicity that made WhatsApp-and-a-diary work in the first place.

## where gymbo fits

We built **Gymbo** for the trainer who's hit this exact wall: class punches in a couple of taps, automatic balances, UPI payments, PDF statements, reminders you send yourself on WhatsApp, a workout builder, and Ask Gymbo, at ₹${PRICE_MONTHLY_INR}/mo, priced for an Indian roster, not a Western one.

We're not the right tool for a gym chain or a remote coach billing in dollars. We're the right tool for the one-person training business that's outgrown the notebook.`,
};

// We-authored roundup (gy-k2543.4). The honesty/disclosure framing is
// intentional + load-bearing for trust + AI-citability — do not strip it.
// Competitor pricing matches the live re-verify (2026-06-23) + Akton researcher
// profile (2026-06-24). Ask Gymbo capability claims are held until gy-fa0na resolves.
const roundupBestApps: Post = {
  slug: "best-apps-for-independent-personal-trainers-in-india-2026",
  title: "best apps for independent personal trainers in india (2026)",
  dek: "An honest, India-specific comparison of the tools independent trainers actually use: Gymbo, Akton, WellnessZ, Trainerize, and TrueCoach. Features, price, and who each one is really for.",
  date: "2026-06-24",
  metaTitle: "Best Apps for Independent Personal Trainers in India (2026) | Honest Comparison",
  metaDescription:
    "An honest, India-specific comparison of the tools independent trainers actually use: Gymbo, Akton, WellnessZ, Trainerize, and TrueCoach. Features, price, and who each one is really for.",
  faq: [
    {
      q: "What is the best app for an independent personal trainer in India?",
      a: `It depends on your business. For a solo trainer in India tracking their own clients, sessions, and payments from a phone or laptop, an India-native, session-first tool like Gymbo fits well (UPI payment records, reminders you send yourself, ₹${PRICE_MONTHLY_INR}/mo). If you run a gym, Akton is built for facility management. If nutrition is your core offer, WellnessZ is nutrition-first. Global platforms like Trainerize and TrueCoach are strong but priced in dollars with no UPI, GST, or WhatsApp.`,
    },
    {
      q: "Is Akton good for solo personal trainers?",
      a: "Akton is gym-management software: built around members, leads, staff payroll, multi-branch operations, and QR attendance. A solo trainer can use its Trainer app, but it's designed for gyms and studios, not for an independent trainer running their own business. For a solo trainer it's generally over-built.",
    },
    {
      q: "Which trainer apps support UPI and GST in India?",
      a: "India-native tools are built for this. Gymbo records UPI payments. Akton and WellnessZ support UPI billing and GST invoices. The global platforms (Trainerize and TrueCoach) bill in USD and don't support UPI or GST.",
    },
    {
      q: "How much do personal trainer apps cost in India?",
      a: `They range widely. Akton is gym-management software, so check akton.in for its price. Gymbo is ₹${PRICE_MONTHLY_INR}/mo (₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR}/mo effective on annual). WellnessZ starts at ₹499/mo. The global tools are pricier for a real roster: Trainerize lands around ₹${inrFromUsd(23)}+/mo on annual billing and TrueCoach around ₹${inrFromUsd(57.99)}/mo for a 5–20 client trainer, both in USD.`,
    },
    {
      q: "Do these apps work on Android?",
      a: "Most do: Akton, WellnessZ, Trainerize, and TrueCoach all offer Android and iOS apps. Gymbo runs in your browser and has an iPhone app on the App Store. An Android app is coming soon.",
    },
  ],
  bodyMd: `## a note on honesty (read this first)

We make **Gymbo**, one of the apps on this list. So we'll be straight with you: this isn't a ranking designed to crown ourselves #1. It's an honest attempt to help an independent trainer in India pick the right tool, including being clear about where Gymbo *isn't* the answer.

If you run a gym or a multi-trainer studio, Gymbo is the wrong tool and we'll point you to a better one below. If you coach clients remotely in dollars, same. Gymbo is built for one specific person: the independent trainer in India running their own clients from their phone. Here's the whole field, fairly.

*Prices and features verified June 2026. Apps change; check each app's site for current details.*

## the honest landscape

Plenty of independent trainers in India don't use any of these apps yet. They run on **WhatsApp + a paper diary + UPI**: free, universal, and good enough until the admin starts eating real hours. (We wrote a full guide on [how India's independent trainers run their business](/blog/how-india-independent-trainers-run-their-business/).)

When trainers do look for software, the field splits into three groups:

1. **India-native tools** built for the local market (UPI, INR, WhatsApp): **Gymbo**, **Akton**, **WellnessZ**.
2. **Global coaching platforms** built for Western economics (USD, no UPI/GST): **Trainerize**, **TrueCoach**.
3. **Gym-management suites** built for facilities, not solo trainers (Mindbody, Glofox, and in India, Akton leans this way).

The honest truth is that these tools are built for **different people**. The right pick depends entirely on what kind of business you run.

## the comparison at a glance

| App | Best for | Built for the solo trainer? | India-native (UPI/WhatsApp) | Platform | Entry price | Free trial |
|---|---|---|---|---|---|---|
| **Gymbo** | The independent trainer in India | ✅ Yes, it's the whole point | ✅ Yes | Web, iPhone (Android app coming soon) | **₹${PRICE_MONTHLY_INR}/mo** (₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR}/mo on annual) | ${GYMBO_FREE_ROW} |
| **Akton** | Gyms & multi-branch studios | ➖ It's gym-management software | ✅ Yes | iPhone, Android, web | See akton.in | Not stated |
| **WellnessZ** | Dietitians & nutrition-led coaches | ➖ Nutrition-first, not session-first | ✅ Yes | iPhone, Android, web | **₹499/mo** (40 clients) | 14 days |
| **Trainerize** | Global online coaching at scale | ✅ but Western-priced | ❌ No | iPhone, Android, web | $9/mo on annual billing (about ₹${inrFromUsd(9)}), 2 clients | 30 days |
| **TrueCoach** | Remote 1:1 programming | ✅ but Western-priced | ❌ No | iPhone, Android, web | about $26/mo (about ₹${inrFromUsd(26.34)}), 5 clients | 14 days |

## the apps, one by one

### Gymbo: for the independent trainer in India

**Who it's for:** A solo personal trainer in India tracking their own clients, sessions, payments, and balances from a phone or laptop.

**What it does (honestly):** Punch a class in a couple of taps and balances update themselves; a structured client CRM; payment tracking with a running ledger; see who owes and send a reminder; day/week/month scheduling with conflict detection; a workout builder plus a template library; client vitals, photos and notes; a QR profile card; and CSV/PDF export. ₹${PRICE_MONTHLY_INR}/mo (₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR}/mo effective on the annual plan), one flat price.

**Where it's strong:** Speed and focus. It does one job, running a one-person training business in India, and does it without the weight of a gym suite or a Western coaching platform. UPI payment records and an Indian price are built in, not bolted on.

**Be aware:** It runs in your browser and on iPhone (an Android app is coming soon). It doesn't generate workouts with AI; it gives you a builder. And it's genuinely not for gyms: no multi-branch, staff payroll, or member-facing app.

### Akton: for gyms and multi-branch studios

**Who it's for:** Small-to-mid Indian **gyms and studios** that need to manage members, leads, staff, and multiple branches on a tight budget.

**What it does:** QR-code attendance, member management, automated subscription billing and renewals, a lead pipeline, staff attendance and payroll ("PT split payout"), multi-branch views, retention and live-occupancy analytics, and a branded member app with streaks and leaderboards. It's a genuinely complete **gym-operations** stack at an aggressive price.

**Where it's strong:** Price and operational depth for facilities. Unlimited members under one plan is a real draw versus Mindbody or Glofox, and the member-engagement layer is useful for gyms that want retention and community.

**Be aware:** Despite some blog copy that mentions "solo trainers," Akton is built around **gym operations**: members, leads, staff, branches, biometric attendance. The trainer is modeled as *staff inside a gym*, not as the business owner. If you're a solo trainer, it's over-built for you. We haven't verified its current price, so check akton.in. (See our full [Akton alternative for solo trainers](/alternatives/akton/).)

### WellnessZ: for dietitians and nutrition-led coaches

**Who it's for:** Dietitians, nutritionists, and coaches whose core offer is **diet and meal planning**.

**What it does:** Nutrition-first client management with a large Indian meal database, meal/diet planning with nutrition AI, two-way WhatsApp, and INR billing. Plans start at ₹499/mo (up to 40 clients) and ₹999/mo (up to 120), with a white-label option on custom pricing.

**Where it's strong:** Nutrition. If meal planning is the heart of your service, WellnessZ is built for exactly that, and it's India-native.

**Be aware:** It's **nutrition-first, not session-first**: built more for the health coach who plans meals than the personal trainer who runs sessions. It also caps clients by tier (40, then 120), where a session-focused trainer may prefer a flat price. (See our full [WellnessZ alternative](/compare/gymbo-vs-wellnessz/).)

### Trainerize: for global online coaching at scale

**Who it's for:** Coaches running online programs for clients who pay in dollars, who want a large content library and a branded client app.

**What it does:** Deep programming, an AI Workout Builder, nutrition and habit coaching, in-app community and messaging, custom-branded apps, and broad wearable integrations. Used by 400,000+ trainers worldwide.

**Where it's strong:** Feature depth, ecosystem, and brand. For remote coaching at scale, it's a category leader.

**Be aware:** It's built for **Western economics**. The free tier covers 1 client, Grow is $9/mo on annual billing ($10 monthly) for 2, and a realistic 5–20 client seat lands at the Pro tier from around $23/mo on annual billing ($25 monthly), roughly ₹${inrFromUsd(23)}+, before add-ons. There's **no UPI, no INR billing, no GST, and no WhatsApp**. (See our full [Trainerize alternative for India](/alternatives/trainerize/).)

### TrueCoach: for remote 1:1 programming

**Who it's for:** Established remote coaches who program closely for individual clients and bill them by card.

**What it does:** One of the cleanest remote-programming tools available: a strong workout builder, 3,000+ exercise videos, solid progress tracking (metrics, photos, compliance), strong in-app messaging, and easy Stripe-based client billing.

**Where it's strong:** Remote 1:1 programming and client billing. Coaches consistently rate it highly for exactly that.

**Be aware:** It's **USD-priced and capped by client count**: Starter about $26/mo (5 clients), Standard about $58/mo (20 clients), Pro about $137/mo (50 clients). There's **no UPI, INR, GST, or WhatsApp**, and on the pages we read, **no session booking**. (See our full [TrueCoach alternative for India](/alternatives/truecoach/).)

## how to choose

- **You're a solo trainer in India, paid in rupees, tracking your own clients** → an India-native, session-first tool like **Gymbo** fits best (it runs in your browser on your phone or laptop).
- **You run a gym or multi-branch studio** with members, staff, and leads → **Akton** is built for that; Gymbo isn't.
- **Your core offer is diet and nutrition planning** → **WellnessZ** is built nutrition-first.
- **You coach online at scale and charge in dollars** → **Trainerize**.
- **You do detailed remote 1:1 programming and bill by card** → **TrueCoach**.

There's no single "best app." There's the best app for the business you actually run.`,
};

export const POSTS: Post[] = [guideIndiaTrainers, roundupBestApps];

export function postBySlug(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
