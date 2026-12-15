// "X alternative for india" comparison pages (gy-k2543.3). Same Post shape as
// the blog; rendered by ArticlePage at /alternatives/<slug>/. Copy from
// crew/content/output/page-alternatives-*.md. Competitor pricing VERIFIED against
// the live pricing pages on 2026-06-23. The TrueCoach "5% transaction fee" was
// REMOVED — it is not stated on truecoach.co/pricing (only third-party reported).
// Gymbo framing: "one flat price, no per-client tiers" (never "unlimited clients").
import type { Post } from "../blog/posts";
import { GYMBO_FREE_ROW, PRICE_MONTHLY_INR, PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR, PRICE_ANNUAL_INR_DISPLAY } from "../../lib/trialAccess";
import { inrFromUsd, FX_FOOTNOTE, USD_INR } from "../../lib/fx";

const truecoach: Post = {
  slug: "truecoach",
  title: "truecoach is built for remote coaching in dollars. gymbo is built for india.",
  dek: "TrueCoach is a genuinely good product: one of the cleanest tools out there for coaches who program closely for remote 1:1 clients. But it's built for Western online coaching: priced in US dollars, capped by client count, with no UPI, no GST invoicing, and no WhatsApp.",
  date: "2026-06-23",
  // metaTitle/metaDescription are unused (no code reads them — see the static
  // build entry instead) but kept in sync so a future edit here isn't a false fix.
  // The served <title>/<meta description> live in alternatives/truecoach/index.html.
  metaTitle: "TrueCoach Alternative for Personal Trainers in India | Gymbo",
  metaDescription:
    "TrueCoach is a strong remote-coaching tool, but it's priced in dollars, caps your clients, and has no UPI, GST, or WhatsApp. An honest comparison for personal trainers in India.",
  faq: [
    {
      q: "Is there a TrueCoach alternative for Indian personal trainers?",
      a: `Yes. Gymbo is built specifically for independent trainers in India (payments in UPI or cash, INR pricing, reminders you send yourself on WhatsApp, and built-in scheduling), from ₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR}/mo (₹${PRICE_MONTHLY_INR}/mo billed monthly), one flat plan with no per-client caps. TrueCoach is a strong remote-coaching tool but bills in USD and doesn't offer UPI, GST, or WhatsApp.`,
    },
    {
      q: "How much does TrueCoach cost in India?",
      a: `TrueCoach bills in US dollars across three client-capped tiers: Starter (about $26/mo, up to 5 clients), Standard (about $58/mo, up to 20 clients), and Pro (about $137/mo, up to 50 clients) on annual billing. For a 5–20 client trainer that's roughly ₹${inrFromUsd(57.99)}/mo. (Check truecoach.co/pricing for current rates.)`,
    },
    {
      q: "Does TrueCoach support UPI or GST?",
      a: "There's no evidence TrueCoach offers UPI payments or GST invoicing; it uses USD, Stripe-based billing built for Western coaches. Gymbo records UPI and cash payments in rupees.",
    },
    {
      q: "Does TrueCoach have scheduling?",
      a: "It schedules workouts for clients. On the pages we read, it has no session booking. Gymbo includes a week-view schedule with class punches in a couple of taps.",
    },
    {
      q: "Is Gymbo cheaper than TrueCoach?",
      a: `For an Indian trainer, by a wide margin. Gymbo is one flat plan from ₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR}/mo (₹${PRICE_MONTHLY_INR}/mo monthly) with no per-client caps. TrueCoach's tiers put a 5–20 client trainer at roughly ₹${inrFromUsd(57.99)}/mo.`,
    },
  ],
  bodyMd: `If you train clients in India and get paid in rupees, here's an honest comparison so you can choose well.

## the honest comparison

| | **Gymbo** | **TrueCoach** |
|---|---|---|
| Built for | Independent mobile trainers in India | Remote 1:1 coaches (mainly US/Western) |
| The main job | Punch a class in a couple of taps; track payments & balances | Remote programming & client engagement |
| Entry price | **₹${PRICE_MONTHLY_INR}/mo** (₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR}/mo annual) | Starter about $26/mo (about ₹${inrFromUsd(26.34)}), caps at **5 clients** |
| Price for a real 5–20 client roster | **₹${PRICE_MONTHLY_INR}/mo flat, no client caps** | Standard about $58/mo (**about ₹${inrFromUsd(57.99)}**), caps at **20 clients** |
| Pricing model | One flat price, no per-client tiers | Tiered by active client count (5 / 20 / 50) |
| Payment fees | UPI via Razorpay (standard rates) | Stripe-based |
| UPI / INR billing | ✅ Razorpay, priced in ₹ | ❌ USD billing, no UPI |
| WhatsApp | ✅ You send reminders yourself | ❌ Uses its own in-app chat |
| Scheduling / session booking | ✅ Week view, day carousel | Schedules workouts; no session booking on the pages we read |
| Sign-in | Phone, Apple, or Google | Email/password |
| Class punches | A couple of taps, balance updates itself | Programming-led; logs workouts, not payments |
| Progress tracking | Vitals + photos (shipping this quarter) | ✅ Strong: metrics, photos, compliance |
| Exercise video library | Growing | ✅ 3,000+ videos |
| Free trial | ${GYMBO_FREE_ROW} | 14 days, no card |

*TrueCoach figures: annual-billed rates verified against truecoach.co/pricing on 23 June 2026 (${FX_FOOTNOTE}). Re-check truecoach.co/pricing for current pricing.*

## where truecoach is genuinely better

We'll be straight about it: TrueCoach does several things very well, and if these are your priorities, it may be the right choice:

- **Remote 1:1 programming.** It's one of the best tools available for coaches who build detailed programs for individual remote clients.
- **A large exercise library.** 3,000+ demonstration videos, plus your own uploads.
- **Strong progress tracking.** Body metrics, progress photos, compliance rates, and milestones.
- **Clean in-app messaging.** Rich-media chat that keeps coach–client communication in one place.
- **Easy card billing.** Stripe-powered recurring payments that clients manage themselves. Coaches consistently rate this highly.
- **Mature and well-supported,** backed by Xplor Technologies.

Gymbo isn't trying to out-feature TrueCoach on remote programming. We're built for a different person: the Indian trainer running in-person and hybrid sessions who needs payments, balances, and scheduling handled fast and locally.

## where it doesn't fit an indian trainer

- **Priced in dollars, and not cheap.** A realistic seat for a 5–20 client trainer is the Standard tier at roughly **₹${inrFromUsd(57.99)}/mo**. That's a large share of an independent Indian trainer's monthly income.
- **Client caps.** Plans are capped at 5, 20, and 50 active clients. Grow past a tier and your price jumps.
- **No UPI, no INR, no GST.** Billing is USD and Stripe-based; there's no UPI option and nothing built for Indian GST invoicing.
- **No WhatsApp.** It replaces WhatsApp with its own chat, but your clients are already on WhatsApp.
- **No session booking.** TrueCoach schedules workouts for clients. On the pages we read, it has no session booking, which matters for in-person training.

## when to choose which

**Choose TrueCoach if:**
- You coach clients remotely and charge in USD/EUR/GBP.
- Detailed remote programming and a large exercise library are central to your work.
- You bill clients by card and don't need UPI, GST, or session booking.

**Choose Gymbo if:**
- You train clients in India and get paid in rupees (UPI).
- You want class punches in a couple of taps, with balances that reconcile themselves.
- You need to track UPI and cash payments, send your own WhatsApp reminders, and run a real schedule.
- You want one flat, India-priced subscription with no per-client caps.

## the price story, plainly

For a working roster of 5–20 clients, TrueCoach lands around **₹${inrFromUsd(57.99)}/mo** (Standard tier, annual billing). For an independent Indian trainer, that's not a small line item.

Gymbo is **one flat plan, two ways to pay: ₹${PRICE_MONTHLY_INR}/mo, or ₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR}/mo on the annual plan (₹${PRICE_ANNUAL_INR_DISPLAY}/yr)**, with no per-client caps. Your roster grows; your bill doesn't.`,
};

const trainerize: Post = {
  slug: "trainerize",
  title: "Trainerize alternative for personal trainers in India, priced in rupees",
  dek: `At 20 or 30 clients Trainerize Pro costs $71 a month billed yearly, about ₹${inrFromUsd(71)}. Gymbo Pro is ₹${PRICE_MONTHLY_INR} a month at any client count, and you send the reminders yourself.`,
  date: "2026-06-23",
  // metaTitle/metaDescription are unused (no code reads them — see the static
  // build entry instead) but kept in sync so a future edit here isn't a false fix.
  // The served <title>/<meta description> live in alternatives/trainerize/index.html.
  metaTitle: "Trainerize alternative, with prices in rupees | Gymbo",
  metaDescription:
    `Trainerize costs about ₹${inrFromUsd(71)} a month at 20 or 30 clients, billed yearly. Gymbo is ₹${PRICE_MONTHLY_INR} for any number of clients. Read 15 December 2026.`,
  faq: [
    {
      q: "Is there a Trainerize alternative for Indian personal trainers?",
      a: `Yes. Gymbo is for independent trainers in India: you record UPI or cash payments and send reminders yourself on WhatsApp. Pro is ₹${PRICE_MONTHLY_INR} a month, or ₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR} a month billed yearly.`,
    },
    {
      q: "How much does Trainerize cost in India?",
      a: "Trainerize bills in US dollars. The free tier covers 1 client; Grow is $9/mo billed annually ($10 billed monthly) and covers 2 clients; Pro starts at $23/mo billed annually ($25 billed monthly) for 5 clients and costs more as your roster grows, before add-ons like payments or nutrition. (Check trainerize.com/pricing for current pricing.)",
    },
    {
      q: "Does Trainerize support UPI or GST?",
      a: "Their pricing page lists US dollar prices plus applicable taxes. It does not list UPI or GST invoices. Gymbo records UPI and cash payments, and the iPhone app makes GST receipts once you add your GSTIN.",
    },
    {
      q: "Is Gymbo cheaper than Trainerize?",
      a: "For more than one client, yes, on list price. Gymbo Pro is one price for any number of clients. Trainerize's price rises with clients and add-ons.",
    },
    {
      q: "Is there a free trial for Gymbo and for Trainerize?",
      a: "Yes, for both. New web sign-ups get 30 days of Pro free with no card on Gymbo. Trainerize also gives 30 days with no card.",
    },
  ],
  bodyMd: `Here's an honest look at both, so you can pick what's actually right for you.

## the honest comparison

| | **Gymbo** | **Trainerize** |
|---|---|---|
| Built for | Independent mobile trainers in India | Coaches → studios → gyms → enterprise (global) |
| The main job | Punch a class in a couple of taps; track payments & balances | Online coaching, programming & client engagement |
| Entry price | **₹${PRICE_MONTHLY_INR}/mo** (₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR}/mo annual) | Free for 1 client. Paid plans from $9/mo (about ₹${inrFromUsd(9)}), which covers 2 clients |
| Price for a real 5–20 client roster | **₹${PRICE_MONTHLY_INR}/mo flat, no client caps** | **$23+/mo (about ₹${inrFromUsd(23)}+)** on Pro, before add-ons |
| Pricing model | One flat price: your roster grows, your bill doesn't | Tiered by client count; add-ons stack on top |
| UPI / INR billing | ✅ Razorpay, priced in ₹ | Priced in US dollars. UPI not listed on their pricing or features pages |
| WhatsApp | ✅ You send reminders yourself | Not listed on their pricing or features pages |
| Session packs | Pack per client; the balance drops when you punch a class | Listed as a feature. The pages we read do not say how sessions left are counted |
| AI | Ask Gymbo + workout builder | AI Workout Builder listed |
| Exercise/content library | Growing | Exercises, workouts and programs listed |
| Branded client app | Not yet | ✅ (paid add-on) |
| Free trial | ${GYMBO_FREE_ROW} | 30 days, no card |

*Trainerize details read from trainerize.com/pricing and trainerize.com/features on 14 December 2026. Prices are per month, billed yearly; monthly billing is about 10% higher. Rupees at about ₹${USD_INR} to the US dollar (open.er-api.com, 15 December 2026). Check their pages for current details.*

## monthly price by number of clients

What it costs a month, read 15 December 2026:

| Clients | Trainerize, billed yearly | Gymbo Pro |
|---|---|---|
| 2 | Grow, $9, about ₹${inrFromUsd(9)} | ₹${PRICE_MONTHLY_INR} |
| 5 | Pro 5, $23, about ₹${inrFromUsd(23)} | ₹${PRICE_MONTHLY_INR} |
| 20 | Pro 30, $71, about ₹${inrFromUsd(71)} | ₹${PRICE_MONTHLY_INR} |
| 30 | Pro 30, $71, about ₹${inrFromUsd(71)} | ₹${PRICE_MONTHLY_INR} |

Trainerize sells seats in steps, so 20 clients fall in the 30-client tier. Prices are in US dollars per month on annual billing, before tax and add-ons such as payments, nutrition or a custom branded app. Billed monthly, Pro 30 is $79 on their page. Source: trainerize.com/pricing, read 15 December 2026. Rupees at about ₹${USD_INR} to the dollar (open.er-api.com, 15 December 2026), rounded to the nearest ₹50. Gymbo: getgymbo.com/pricing, GST included. The yearly plan is ₹${PRICE_ANNUAL_INR_DISPLAY}.

New web sign-ups get 30 days of Pro free with no card. Trainerize also gives 30 days with no card.

## who it suits

Gymbo suits a trainer who sees clients in person, is paid by UPI or cash, and wants one rupee price for packs and payments from a phone. Trainerize suits a trainer who coaches online and wants a client app with programs, meal tracking and messaging. Gymbo has no client app and does not message your clients.

## where trainerize is genuinely better

We're not going to pretend otherwise: Trainerize wins on several things, and if these matter most to you, it may be the right call:

- **Feature depth.** Nutrition coaching, habit coaching, in-app community, video coaching, and a large exercise library. Trainerize does a lot, and does it well.
- **A mature ecosystem.** Custom-branded client apps, deep wearable/device integrations, and an established marketplace.
- **Brand and scale.** Trainerize says over 400,000 trainers and coaches use it ([trainerize.com/about](https://www.trainerize.com/about/), read 14 December 2026). That maturity is real.
- **Built for online coaching at scale.** If your model is remote programming for clients paying in dollars, Trainerize is built for exactly that.

Gymbo will not win on feature count, and we're not trying to. We do one thing: make running an independent training business in India fast, cheap, and structured.

## when to choose which

**Choose Trainerize if:**
- You coach clients remotely and charge in USD/EUR/GBP.
- You need a custom-branded client app and a large content library.
- Nutrition and habit coaching are core to your offer.
- Price is a small fraction of your per-client revenue.

**Choose Gymbo if:**
- You train clients in India and get paid in rupees (UPI).
- You want to punch a class in a couple of taps and see who's paid and who owes.
- You need to track UPI and cash payments and send your own WhatsApp reminders.
- You want one flat, India-priced subscription, not a bill that climbs with every client and add-on.

## the price story, plainly

On list price, Trainerize Pro starts at $23 a month (about ₹${inrFromUsd(23)}) for 5 clients, billed yearly, before add-ons such as payments or nutrition.

Gymbo is **one flat plan, two ways to pay: ₹${PRICE_MONTHLY_INR}/mo, or ₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR}/mo on the annual plan (₹${PRICE_ANNUAL_INR_DISPLAY}/yr)**, with no per-client caps. Your roster grows; your bill doesn't.

## move from trainerize to gymbo

1. Before you downgrade or cancel, note each client's name, rate and sessions left. Trainerize says that if you cancel, clients above the free plan limit are deactivated.
2. Sign up for Gymbo. On iPhone, add your clients from your phone's contacts. On the web, type them in. Set each one's pack and rate.
3. For a client midway through a pack, enter the classes they have left and what those classes cost, and turn Mark as paid off. No new payment is recorded.
4. Add weekly time slots.
5. Check a few balances against your old records, then cancel.

Adding clients and recording payments are part of Pro. Gymbo cannot import from another app.`,
};

// Akton (branded "Fitrack") — gym-management software. Differentiate on FIT
// (solo trainer vs gym facility), NOT price (Akton's price is not verified here). Both are
// genuinely India-native (UPI/GST/WhatsApp — researcher-verified 2026-06-24), so
// that's ante, not the wedge. Facts from crew/researcher/output/gymbo-competitor-
// akton-2026-06-24.md (canonical). Do NOT publish Akton user/member counts.
const akton: Post = {
  slug: "akton",
  title: "akton runs gyms. gymbo runs you.",
  dek: "Akton is gym software: memberships, attendance and QR check-in. Gymbo is for a trainer who works alone, in homes, parks or a society gym.",
  date: "2026-06-24",
  metaTitle: "Akton Alternative for Solo Trainers | Gymbo",
  metaDescription:
    "Akton or Gymbo: gym software against an app for one trainer. Who each suits, prices and how to move. Read in December 2026.",
  faq: [
    {
      q: "Is Akton good for independent personal trainers?",
      a: "Its App Store listing names personal trainers, but most of what it lists is for running a gym: memberships, renewals and member check-in.",
    },
    {
      q: "What's the difference between Akton and Gymbo?",
      a: "Akton runs a gym's members. Gymbo keeps one trainer's classes, payments and balances.",
    },
    {
      q: "Is Gymbo cheaper than Akton?",
      a: `Not at the offer we saw. On 14 December 2026 Akton Coach's App Store listing showed a limited offer of ₹199 a month. Gymbo Pro is ₹${PRICE_MONTHLY_INR} a month, or ₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR} a month billed yearly.`,
    },
    {
      q: "Does Gymbo have the gym features Akton has?",
      a: "No. Gymbo has no member check-in, staff or branches.",
    },
  ],
  bodyMd: `## the honest comparison

| | **Gymbo** | **Akton** |
|---|---|---|
| Built for | A trainer working alone | Gym owners and fitness business managers; the listing also names personal trainers |
| Main job | Punch classes, record payments, see balances | Memberships, attendance, renewals and member engagement |
| Check-in | You punch the class | QR check-in by members |
| Session packs | Pack per client; the balance drops when you punch a class | Not listed |
| Reminders | You send them yourself | Automated reminders listed |
| Apps | Web and iPhone. Android coming soon | iPhone and Android apps for owner and members |
| Price in rupees | ₹${PRICE_MONTHLY_INR} a month, or ₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR} a month billed yearly, GST included | Listing shows a limited offer of ₹199 a month (14 December 2026). One subscription covers both apps |

*Akton details are from the Akton and Akton Coach listings on the App Store in India and on Google Play, read 14 December 2026.*

## where akton is genuinely better

If you run a gym or a studio, Akton is built for exactly that, and it does a lot well:

- QR check-in and a live view of how busy the gym is.
- Membership sign-ups, renewals and expiry tracking.
- Automated reminders to inactive members.
- A member app with goals and competitions.

None of this is a knock on Akton. It's a complete tool for a gym owner. It's just built for a different person than you, if you're solo.

## what gymbo does instead

Gymbo strips it down to the one-person business:

- **Punch a class in a couple of taps**: balances update themselves.
- **Payment tracking with a running ledger**: see who's paid, who owes, who's running low; send a reminder when you need to.
- **UPI and cash payments**, recorded in the app.
- A schedule with day, week and month views. The iPhone app flags a clash.
- **A workout builder** with a template library.
- No gym to set up. You add your clients and start.

## when to choose which

**Choose Akton if:**
- You run a gym or studio.
- Your members check themselves in.
- You want reminders sent automatically.

**Choose Gymbo if:**
- You're an independent trainer and the business is *you*.
- You work out of homes, parks, or a shared gym, with no facility to manage.
- You want class punches in a couple of taps, clean payment tracking, and a tool you can run from your phone in seconds.

## on price, honestly

On 14 December 2026 Akton Coach's App Store listing showed a limited offer of ₹199 a month, so check the current price with them. Gymbo Pro is ₹${PRICE_MONTHLY_INR} a month, or ₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR} a month billed yearly.

## move from akton to gymbo

1. Before you cancel, note each client's name, rate and sessions left.
2. Sign up for Gymbo. On iPhone, add your clients from your phone's contacts. On the web, type them in. Set each one's pack and rate.
3. For a client midway through a pack, enter the classes they have left and what those classes cost, and turn Mark as paid off. No new payment is recorded.
4. Add weekly time slots.
5. Check a few balances against your old records, then cancel.

Adding clients and recording payments are part of Pro. Gymbo cannot import from another app.`,
};

// gm-cz1.13 batch 1: CoachFit comparison. Copy: gymbo_gtm pm growth/pages-batch1/coachfit-alternative.md.
// CoachFit facts re-read on coachfit.in/pricing and coachfit.in on 10 Dec 2026: ₹299/month, ₹2999/year,
// "For one gym", "Free for 5 days, and no card to start", WhatsApp "₹0.28 a message", reminders
// "go out on their own". GST not stated on their pages, so no GST claim is made for them.
const coachfit: Post = {
  slug: "coachfit",
  title: "CoachFit alternative for personal trainers",
  dek: "Gymbo is for independent trainers who want to punch classes, record payments and send statements themselves.",
  date: "2026-12-10",
  metaTitle: "CoachFit alternative for personal trainers | Gymbo",
  metaDescription: "CoachFit or Gymbo: price, session packs, fee reminders and how to move. CoachFit details read on their site in December 2026.",
  faq: [
    { q: "Is Gymbo cheaper than CoachFit?", a: `Not by the month: CoachFit lists ₹299 and Gymbo Pro is ₹${PRICE_MONTHLY_INR}. Both list ₹${PRICE_ANNUAL_INR_DISPLAY} a year.` },
    { q: "Does Gymbo message my clients?", a: "No. You send statements yourself." },
    { q: "Does Gymbo track session packs?", a: `Yes. Set a pack for each client. The balance updates when you punch a class, and clients with 3 or fewer classes left are due to renew.` },
  ],
  bodyMd: `| | Gymbo | CoachFit |
|---|---|---|
| Monthly price | ₹${PRICE_MONTHLY_INR}, GST included | ₹299 |
| Yearly price | ₹${PRICE_ANNUAL_INR_DISPLAY}, GST included | ₹2,999 |
| What the price covers | Per trainer account | For one gym, as listed |
| To try it | Free plan: view and export records | 5 days free, no card to start |
| Fee reminders | You send statements yourself | Sent on WhatsApp automatically, ₹0.28 a message |
| Session packs | Pack per client; the balance drops when you punch a class | Session packages, counted down as delivered |
| If you cancel | Records export as PDF or CSV | Their site says data is kept 90 days after the account closes |

CoachFit details are from coachfit.in. Read 10, 13 and 14 December 2026. Check their site for current terms.

## Which to pick

Pick CoachFit if you want reminders sent for you, or a lower monthly price.

Pick Gymbo if you want to decide what your clients receive, and, with Pro, your logo or brand name on each PDF statement.

## Move from CoachFit to Gymbo

1. Before you cancel, note each client's name, rate and sessions left.
2. Sign up for Gymbo and add your clients from your phone's contacts, or type them in. Set each one's pack and rate.
3. For a client midway through a pack, enter the classes they have left and what those classes cost, and turn Mark as paid off. No new payment is recorded.
4. Add weekly time slots.
5. Check a few balances against your old records, then cancel.

Adding clients and recording payments are part of Pro.`,
};

// gm-c9g.3: Everfit, My PT Hub, FitBudd comparisons. Copy: landing draft approved by pm 10 Dec 05:1xZ
// (/home/kanaba/gymbo-evidence/gm-c9g.3/draft-copy.md), facts from gymbo_gtm growth/competitors/
// comparison-facts-20261208.md, prices re-read on each vendor's pricing page on 10 Dec 2026. Vendor site only,
// "not listed on their site" never "not supported", no rupee conversion of their prices.
const everfit: Post = {
  slug: "everfit",
  title: "Everfit alternative for personal trainers in India",
  dek: "Everfit is built for online coaching, priced in dollars by client count. Gymbo is for independent trainers in India who punch classes, record UPI and cash payments and send statements themselves.",
  date: "2026-12-10",
  metaTitle: "Everfit alternative for personal trainers in India | Gymbo",
  metaDescription: "Everfit or Gymbo for trainers in India: price, session packs, UPI and how to move. Everfit details read on their site in December 2026.",
  faq: [
    { q: "Is Gymbo cheaper than Everfit?", a: `For a trainer with more than 5 clients, Everfit's Pro price rises with each client tier. Gymbo Pro is ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year for any number of clients.` },
    { q: "Does Everfit take UPI?", a: `Their site does not list UPI. Gymbo records UPI and cash payments you receive.` },
    { q: "Can I use Gymbo on my phone?", a: `Yes. Gymbo for iPhone is on the App Store. Android app coming soon: until then Gymbo runs in your Android browser.` },
    { q: "Does Gymbo track session packs?", a: `Yes. Set a pack for each client. The balance updates when you punch a class, and clients with 3 or fewer classes left are due to renew.` },
  ],
  bodyMd: `| | Gymbo | Everfit |
|---|---|---|
| Price | ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year, GST included | Pro from $19 a month billed monthly, $16 billed annually, for 5 clients |
| Client limit | One price, no per-client tiers | Price rises with clients: 10 clients $29, 20 clients $49 a month |
| Free plan | View and export your records | Up to 5 clients |
| Rupee pricing | Yes | Not listed on their site |
| UPI or cash payments | Record them against each client's balance | Online payments add-on from $9 a month. UPI not listed on their site |
| WhatsApp reminders | Pre-written templates you send yourself | Not listed on their site |
| Apps | Web, iPhone app on the App Store, Android app coming soon | iOS and Android apps |
| Session packs | Pack per client; the balance drops when you punch a class | Session credits issued with coaching packages (payments add-on) |
| Client data export | PDF or CSV | Not listed on the pages we read |

Everfit details are from everfit.io and help.everfit.io. Read 10, 13 and 14 December 2026. Prices shown in dollars. Check their site for current terms.

## Which to pick

Pick Everfit if you coach clients online, build programs and meal plans for them, and bill in dollars.

Pick Gymbo if you train clients in person in India, get paid by UPI or cash, and want one rupee price however many clients you have.

## Move from Everfit to Gymbo

1. Before you cancel, note each client's name, rate and sessions left.
2. Sign up for Gymbo and add your clients from your phone's contacts, or type them in. Set each one's pack and rate.
3. For a client midway through a pack, enter the classes they have left and what those classes cost, and turn Mark as paid off. No new payment is recorded.
4. Add weekly time slots.
5. Check a few balances against your old records, then cancel.

Adding clients and recording payments are part of Pro.`,
};

const myPtHub: Post = {
  slug: "my-pt-hub",
  title: "My PT Hub alternative for personal trainers in India",
  dek: "My PT Hub is priced in US dollars and takes payments through Stripe. Gymbo is for independent trainers in India who punch classes, record UPI and cash payments and send statements themselves.",
  date: "2026-12-10",
  metaTitle: "My PT Hub alternative for personal trainers in India | Gymbo",
  metaDescription: "My PT Hub or Gymbo for trainers in India: price, session packs, UPI and how to move. Their details read on their site in December 2026.",
  faq: [
    { q: "Is Gymbo cheaper than My PT Hub?", a: `Gymbo Pro is ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year, GST included, for any number of clients. My PT Hub prices in US dollars; its Starter plan covers 3 clients.` },
    { q: "Does My PT Hub take UPI?", a: `Their site lists card payments through Stripe and does not list UPI. Gymbo records UPI and cash payments you receive.` },
    { q: "Can I use Gymbo on my phone?", a: `Yes. Gymbo for iPhone is on the App Store. Android app coming soon: until then Gymbo runs in your Android browser.` },
    { q: "Does Gymbo track session packs?", a: `Yes. Set a pack for each client. The balance updates when you punch a class, and clients with 3 or fewer classes left are due to renew.` },
  ],
  bodyMd: `| | Gymbo | My PT Hub |
|---|---|---|
| Price | ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year, GST included | Starter $25 a month, or $22.50 a month on the annual plan, paid monthly, for 3 clients |
| Client limit | One price, no per-client tiers | 3 clients on Starter, unlimited on Premium and up |
| Free plan | View and export your records | Lite: 1 client |
| Rupee pricing | Yes | Not listed on their site |
| UPI or cash payments | Record them against each client's balance | Card payments through Stripe. UPI not listed on their site |
| WhatsApp reminders | Pre-written templates you send yourself | Not listed on their site |
| Apps | Web, iPhone app on the App Store, Android app coming soon | Client app on iOS and Android |
| Session packs | Pack per client; the balance drops when you punch a class | Not listed on the pages we read |
| Client data export | PDF or CSV | Not listed on the pages we read |

My PT Hub details are from mypthub.net. Prices as shown to visitors in India, read 10 December 2026; other rows read 13 December 2026. Check their site for current terms.

## Which to pick

Pick My PT Hub if you bill clients by card and want a branded client app.

Pick Gymbo if you train clients in person in India, get paid by UPI or cash, and want one rupee price however many clients you have.

## Move from My PT Hub to Gymbo

1. Before you cancel, note each client's name, rate and sessions left.
2. Sign up for Gymbo and add your clients from your phone's contacts, or type them in. Set each one's pack and rate.
3. For a client midway through a pack, enter the classes they have left and what those classes cost, and turn Mark as paid off. No new payment is recorded.
4. Add weekly time slots.
5. Check a few balances against your old records, then cancel.

Adding clients and recording payments are part of Pro.`,
};

const fitbudd: Post = {
  slug: "fitbudd",
  title: "FitBudd alternatives for personal trainers in India, priced in rupees",
  dek: `At 10 clients FitBudd costs $47 a month, about ₹${inrFromUsd(47)}, and at 30 clients $99, about ₹${inrFromUsd(99)}. Gymbo Pro is ₹${PRICE_MONTHLY_INR} a month at any client count, and the trainer sends the reminders.`,
  date: "2026-12-10",
  metaTitle: "FitBudd alternatives, with prices in rupees | Gymbo",
  metaDescription: `FitBudd costs $47 to $99 a month at 10 to 30 clients, about ₹${inrFromUsd(47)} to ₹${inrFromUsd(99)}. Gymbo is ₹${PRICE_MONTHLY_INR} for any number of clients. Read 15 December 2026.`,
  faq: [
    { q: "Is Gymbo cheaper than FitBudd?", a: `FitBudd Starter is $15 a month for 2 clients, plus $4 a month for each extra client, so $47 at 10 clients, about ₹${inrFromUsd(47)}. Gymbo Pro is ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year for any number of clients.` },
    { q: "Does FitBudd have a free plan?", a: `No free plan is listed. FitBudd offers a 30-day trial with no card. Gymbo has a Free plan where you view and export your records.` },
    { q: "Can I use Gymbo on my phone?", a: `Yes. Gymbo for iPhone is on the App Store. Android app coming soon: until then Gymbo runs in your Android browser.` },
    { q: "What does FitBudd cost in rupees for 20 clients?", a: `FitBudd Pro is $79 a month for 20 clients, about ₹${inrFromUsd(79)} at ₹${USD_INR} to the dollar, billed monthly. Gymbo Pro is ₹${PRICE_MONTHLY_INR} a month for 20 clients or any other number.` },
    { q: "Do I need a card to try Gymbo?", a: `No. New web sign-ups get 30 days of Pro free, no card. After that, adding clients, punching classes and recording payments need Pro at ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year. The Free plan lets you sign up, view and export your records.` },
    { q: "Does Gymbo track session packs?", a: `Yes. Set a pack for each client. The balance updates when you punch a class, and clients with 3 or fewer classes left are due to renew.` },
  ],
  bodyMd: `| | Gymbo | FitBudd |
|---|---|---|
| Price | ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year, GST included | Starter $15 a month for 2 clients, Pro $79 for 20 clients, both billed monthly |
| Client limit | One price, no per-client tiers | Per-client charge on every plan above the included clients |
| Free plan | View and export your records | No free plan listed. 30-day trial, no card |
| Rupee pricing | Yes | Not listed on their site |
| UPI or cash payments | Record them against each client's balance | Stripe, Razorpay, PayPal and Apple Pay shown on their site. |
| WhatsApp reminders | Pre-written templates you send yourself | Not listed on their site |
| Apps | Web, iPhone app on the App Store, Android app coming soon | Client app on iOS and Android |
| Session packs | Pack per client; the balance drops when you punch a class | Not listed on the pages we read |
| Client data export | PDF or CSV | Not listed on the pages we read |

FitBudd prices read 15 December 2026 on fitbudd.com/pricing; other rows read 10, 13 and 14 December 2026. Prices shown in dollars. Check their site for current terms.

## What it costs a month at 10, 20 and 30 clients

Read 15 December 2026:

| Clients | FitBudd, billed monthly | Gymbo Pro |
|---|---|---|
| 10 | Starter, $47, about ₹${inrFromUsd(47)} | ₹${PRICE_MONTHLY_INR} (₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR} a month on the yearly plan) |
| 20 | Pro, $79, about ₹${inrFromUsd(79)} | ₹${PRICE_MONTHLY_INR} |
| 30 | Pro, $99, about ₹${inrFromUsd(99)} | ₹${PRICE_MONTHLY_INR} |

How the FitBudd figures come out: Starter is $15 for 2 clients plus $4 for each extra client, so 10 clients is $47. At 20 clients Starter would be $87, so the Pro plan ($79 for 20 clients, then $2 for each extra) is the cheaper one, and it is the plan with a branded app theme and website. At 30 clients Pro is $99. Prices are per month, billed monthly, in US dollars. FitBudd's Super Pro plan, with a fully branded app in the app stores, is $149 for 20 clients plus a one-time setup fee of $75. Source: fitbudd.com/pricing, read 15 December 2026. Rupees at ₹${USD_INR} to the dollar (open.er-api.com, 15 December 2026), rounded to the nearest ₹50; your card statement will use the bank's rate on the day. Gymbo: getgymbo.com/pricing, GST included. The yearly plan is ₹${PRICE_ANNUAL_INR_DISPLAY}.

New web sign-ups get 30 days of Pro free, no card. FitBudd also offers a 30-day trial with no card.

## FitBudd, Gymbo and three other apps

Prices read 15 December 2026 on each vendor's own pricing page. Rupees at ₹${USD_INR} to the dollar where we convert, rounded to the nearest ₹50.

| App | Free plan | Paid price read | Client app | Suits |
|---|---|---|---|---|
| Gymbo | View and export your records. Adding clients, punching classes and recording payments need Pro | ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year, any number of clients | iPhone app and web, works in an Android browser. No client app | In-person trainers paid by UPI or cash |
| FitBudd | None listed. 30-day trial, no card | $15 a month for 2 clients, plus $4 each extra (Starter) | Yes, iOS and Android | Trainers who want a branded app and online payments |
| Everfit | Up to 5 clients, free | Priced by client count. See [Trainerize vs Everfit](/compare/trainerize-vs-everfit/) for the plans at 5, 10 and 20 clients | Yes, iOS and Android | Online coaches with programs and nutrition tracking |
| Trainerize | 1 client, free | Pro from $23 a month at 5 client seats; the price rises with seats | Yes, iOS and Android | Online coaches who want programs, habits and messaging |
| My PT Hub | 1 client, free | Starter €25 a month for 3 clients; Premium €59 for unlimited clients | Yes, iOS and Android | Coaches who want bookings and a client app, with card payments |

Sources: everfit.io/pricing, trainerize.com/pricing, mypthub.net/pricing, all read 15 December 2026. My PT Hub showed euros when we read it, so no rupee figure is given. Trainerize sells seats in steps, so check the price for your client count on their page.

Each of these has its own page on this site: [Everfit](/alternatives/everfit/), [Trainerize](/alternatives/trainerize/), [My PT Hub](/alternatives/my-pt-hub/).

## Who it suits

Gymbo suits a trainer who sees clients in person, is paid by UPI or cash, and wants to run packs and payments from a phone for one rupee price. FitBudd suits a trainer who wants a client app under their own brand and online payments from clients. Gymbo's clients cannot book, and Gymbo does not message them, so you send each reminder yourself.

## Which to pick

Pick FitBudd if you want to bill clients online and have an app under your own brand, which its Super Pro plan lists at $149 a month for 20 clients plus a $75 setup fee.

Pick Gymbo if you train clients in person in India, get paid by UPI or cash, and want one rupee price however many clients you have.

## Move from FitBudd to Gymbo

1. Before you cancel, note each client's name, rate and sessions left.
2. Sign up for Gymbo and add your clients from your phone's contacts, or type them in. Set each one's pack and rate.
3. For a client midway through a pack, enter the classes they have left and what those classes cost, and turn Mark as paid off. No new payment is recorded.
4. Add weekly time slots.
5. Check a few balances against your old records, then cancel.

Adding clients and recording payments are part of Pro.`,
};

export const ALTERNATIVES: Post[] = [truecoach, trainerize, akton, coachfit, everfit, myPtHub, fitbudd];

/** Related links rendered under an alternatives page (only pages live in the same build). */
// gm-inh.5.5: every alternatives page links all its siblings, so none is reachable from the sitemap alone.
const ALT_NAMES: Record<string, string> = {
  truecoach: "TrueCoach", trainerize: "Trainerize", akton: "Akton", coachfit: "CoachFit", everfit: "Everfit", "my-pt-hub": "My PT Hub", fitbudd: "FitBudd",
};
// gm-705.22: each competitor's alternative page links to its India pricing page.
const PRICING_PAGE_FOR: Record<string, { href: string; label: string }> = {
  trainerize: { href: "/trainerize-pricing-india/", label: "Trainerize pricing in India" },
  everfit: { href: "/everfit-pricing-india/", label: "Everfit pricing in India" },
  truecoach: { href: "/truecoach-pricing-india/", label: "TrueCoach pricing in India" },
  fitbudd: { href: "/fitbudd-pricing-india/", label: "FitBudd pricing in India" },
};

export const ALT_RELATED: Record<string, { href: string; label: string }[]> = Object.fromEntries(
  ALTERNATIVES.map((p) => [p.slug, [
    { href: "/pricing/", label: "Pricing" },
    ...(["trainerize", "akton", "coachfit", "everfit", "my-pt-hub", "fitbudd"].includes(p.slug) ? [{ href: "/session-pack-tracker/", label: "Session pack tracker" }] : []),
    ...(["trainerize", "everfit"].includes(p.slug) ? [{ href: "/compare/trainerize-vs-everfit/", label: "Trainerize vs Everfit for trainers in India" }] : []),
    ...(PRICING_PAGE_FOR[p.slug] ? [PRICING_PAGE_FOR[p.slug]] : []),
    ...(p.slug === "coachfit" ? [{ href: "/blog/best-apps-for-independent-personal-trainers-in-india-2026/", label: "Best apps for independent personal trainers in India" }] : []),
    ...ALTERNATIVES.filter((o) => o.slug !== p.slug).map((o) => ({ href: `/alternatives/${o.slug}/`, label: `${ALT_NAMES[o.slug]} alternative` })),
  ]]),
);

export function alternativeBySlug(slug: string): Post | undefined {
  return ALTERNATIVES.find((p) => p.slug === slug);
}
