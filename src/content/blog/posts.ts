// Blog / content registry. Pure data (no JSX) so it can be imported by the app,
// by src/routes.ts (→ rollup inputs + sitemap), and by vite.config (→ RSS).
// Each post's body is markdown (rendered with `marked`); the FAQ drives BOTH the
// visible FAQ and the FAQPage JSON-LD, so they can't drift. Single H1 = `title`.
import { PRICE_MONTHLY_INR, PRICE_ANNUAL_INR_DISPLAY } from "../../lib/trialAccess";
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
  updated?: string; // ISO yyyy-mm-dd of a rewrite: shown under the H1 as "Updated <date>" instead of the publish date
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

We built **Gymbo** for the trainer who's hit this exact wall: class punches in a couple of taps, automatic balances, UPI payments, [PDF statements](/tools/invoice-generator/), reminders you send yourself on WhatsApp, a workout builder, and Ask Gymbo, at ₹${PRICE_MONTHLY_INR}/mo, [priced for an Indian roster](/pricing/), [not a Western one](/alternatives/trainerize/).

We're not the right tool for a gym chain or a remote coach billing in dollars. We're the right tool for the one-person training business that's outgrown the notebook.`,
};

// gm-inh.30.1: the nine-app comparison. Copy: content's approved file (gm-inh.30, pm 14 Dec); competitor facts
// were read from each company's own site or app store listing on 14 December 2026. Gymbo makes this list and says so.
const roundupBestApps: Post = {
  slug: "best-apps-for-independent-personal-trainers-in-india-2026",
  title: "Best apps for independent personal trainers in India (2026)",
  dek: "If you train clients in person and get paid by UPI or cash, pick an app by how it counts classes, records money and what it costs in rupees. Online coaches who sell programs need a different kind of app, and gyms need gym software. Last checked: 14 December 2026. We make Gymbo, so read our line with that in mind.",
  date: "2026-06-24",
  updated: "2026-12-14",
  metaTitle: "Best Apps for Personal Trainers in India (2026)",
  metaDescription: "9 apps for personal trainers compared: price, session packs and free option. Gymbo makes this list and says so. Last checked 14 December 2026.",
  takeaways: [
    "Gymbo is for a trainer working alone who tracks classes, payments and balances.",
    "Akton and CoachFit are worth a look if you want reminders sent for you.",
    "WellnessZ suits coaches whose main work is diet plans.",
    "Trainerize, TrueCoach, Everfit, My PT Hub and FitBudd are built around programs, and most price by client count in dollars.",
    "With 20 clients, check the price for 20, since entry prices often cover far fewer.",
  ],
  table: {
    caption: "The 9 apps compared",
    head: ["App", "Suits", "Price", "Classes left", "Free option"],
    rows: [
      ["Gymbo", "A trainer working alone in India", `₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year`, "Pack per client; drops when you punch a class", "Free plan: view and export records"],
      ["Akton", "Gym and fitness business owners; its listing also names personal trainers", "Limited offer of ₹199 a month on its App Store listing", "Not listed", "Not listed"],
      ["CoachFit", "A trainer or gym that wants reminders sent", "₹299 a month or ₹2,999 a year, listed for one gym; reminders cost extra per message", "Session packages, counted down", "5 days"],
      ["WellnessZ", "Dietitians and nutrition coaches", "₹499 a month up to 40 clients, ₹999 up to 120", "Not listed on the pricing page", "14 days"],
      ["Trainerize", "Online coaching", "Free for 1 client; $9 a month for 2; Pro from $23 for 5, billed yearly", "Session packs listed; counting not described", "Free for 1 client"],
      ["TrueCoach", "Remote one-to-one programs", "$26.34 a month for 5 clients, $57.99 for 20, billed yearly", "Not listed on the pages we read", "14 days"],
      ["Everfit", "Online coaching", "Pro from $19 a month for 5 clients, $49 for 20", "Session credits (payments add-on)", "Up to 5 clients"],
      ["My PT Hub", "Coaches who bill by card", "$25 a month for 3 clients (Starter)", "Not listed on the pages we read", "1 client"],
      ["FitBudd", "Coaches who want a client app", "$15 a month for 2 clients; $79 for 20; own branded app $149 a month for 20 plus $75 setup", "Not listed on the pages we read", "30-day trial"],
    ],
    source: "Each company's own site or app store listing, read 14 December 2026. My PT Hub price as shown to visitors in India, read 10 December 2026. Prices change, so check before you pay. Trainerize, TrueCoach, Everfit, My PT Hub and FitBudd list in US dollars.",
  },
  faq: [
    {
      q: "What is the best app for an independent personal trainer in India?",
      a: "It depends on what you sell. For classes in person paid by UPI or cash, Gymbo is built for that job. For diet plans, look at WellnessZ, and for online programs, Trainerize, TrueCoach or Everfit.",
    },
    {
      q: "How much do personal trainer apps cost in India?",
      a: "On 14 December 2026, rupee prices we saw ran from ₹199 a month (an Akton limited offer) to ₹999 a month (WellnessZ for up to 120 clients). Most dollar apps charge more as you add clients.",
    },
    {
      q: "Which app tracks how many classes a client has left?",
      a: "Gymbo and CoachFit count them down. Everfit and Trainerize list session credits or packs.",
    },
    {
      q: "Is there a free app for personal trainers?",
      a: "Gymbo has a Free plan where you view and export records. Trainerize is free for 1 client, My PT Hub for 1 client and Everfit for up to 5.",
    },
    {
      q: "Which of these take UPI?",
      a: "Gymbo records UPI payments you receive. The Trainerize, Everfit and My PT Hub pages we read do not list UPI.",
    },
    {
      q: "Do these apps work on Android?",
      a: "Gymbo runs in your Android browser, and its Android app is coming soon. Akton has an Android app, and others list Android apps for coaches or clients.",
    },
  ],
  bodyMd: `## Gymbo, step by step

<figure class="app-screen"><img src="/demos/punch-class-light-phone.webp" width="540" height="1130" loading="lazy" decoding="async" alt='Gymbo on iPhone after a class punch: a "Class punched" notice with Undo, and Meera Bhat's card at 5 / 10 classes.'></figure>

1. Add a client and set their pack and rate.
2. Punch a class after the session, and the balance drops.
3. Record the UPI or cash payment against the client.
4. Send the reminder or statement yourself on WhatsApp.

Adding clients and recording payments are part of Pro. Android app coming soon; Gymbo runs in your Android browser and on iPhone.

## Which to pick

Pick Gymbo if you train in homes, parks or a shared gym and your question is who owes you and who has classes left.

Pick Akton if you run a gym with members who check in. Pick CoachFit if reminders must go out without you.

Pick WellnessZ if meal plans are what clients pay for.

Pick Trainerize, TrueCoach or Everfit if you coach online and write programs. Pick My PT Hub or FitBudd if a client app and card billing matter most.

Compare one by one: [Akton](/alternatives/akton/), [CoachFit](/alternatives/coachfit/), [WellnessZ](/compare/gymbo-vs-wellnessz/), [Trainerize](/alternatives/trainerize/), [TrueCoach](/alternatives/truecoach/), [Everfit](/alternatives/everfit/), [My PT Hub](/alternatives/my-pt-hub/), [FitBudd](/alternatives/fitbudd/).`,
};

export const POSTS: Post[] = [guideIndiaTrainers, roundupBestApps];

export function postBySlug(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
