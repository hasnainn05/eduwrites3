# EduWrites

Academic writing service: students sign up, order and download finished
papers; the team manages orders, writers and prices in the admin panel.

Live at https://eduwrites.com on Cloudflare Workers. See CLOUDFLARE_SETUP.md
for settings, secrets and deployment.

## Stack

- Next.js 15 (App Router) + React 18 + TypeScript + Tailwind CSS 3
- Cloudflare Workers via `@opennextjs/cloudflare`
- D1 (SQLite) for data, R2 for order files, Resend for email
- Auth: email/password (bcrypt) with 6-digit email codes, Google and Facebook
  sign-in (`app/api/auth/google`, `app/api/auth/facebook`),
  JWT session cookies (`token` for students, `admin_token` for admins)
- pnpm

## Layout

```
app/                 pages (App Router) and API routes (app/api)
  admin/             admin panel (dashboard, orders, writers, pricing, settings)
components/          website components; components/admin for the admin panel
context/             signed-in student (UserContext)
lib/                 server and shared logic
  db.ts              D1/R2 access and schema migrations (run on first use)
  auth.ts            sessions, admin checks, API error handling
  users.ts orders.ts writers.ts pricingStore.ts   data access
  orderPricing.ts    price calculation (shared by the calculator and the server)
  email.ts orderEmails.ts   emails via Resend
  i18n/              languages: config, dictionaries (en.ts is the source text)
content/blog/        blog articles, one file per language (lib/blog has the list)
scripts/indexnow.mjs tells search engines about changed pages on deploy
validators/          zod schemas
types/               minimal Cloudflare binding types
```

## Rules of the road

- Never trust a price from the browser: the server recomputes it
  (`app/api/orders/route.ts`).
- Payments: Stripe Checkout (`lib/stripe.ts`, `lib/payments.ts`). New orders
  are "unpaid" until Stripe confirms (return page or signed webhook, which
  must match the order's amount and currency); only then do the order emails
  go out. Without `STRIPE_SECRET_KEY` orders are placed straight away, as before.
  Bank transfer (`lib/bankTransfer.ts`): account details live in the
  `settings` table (Admin → Payments); the student uploads a receipt
  (order_files kind "receipt"), the order goes to "pending", and the team
  confirms the payment, which starts it. A paid order (card, confirmed
  transfer, or "Mark as paid") goes straight to "in-progress" (Active); the
  admin "Pending" list holds unpaid orders and transfers to confirm.
- Deadlines: 14 days is the default; 30 days is offered for every order.
  Large writing orders in a short time cost more on the extra pages only
  (`VOLUME_RULES` in `lib/orderPricing.ts`): each page above the limit costs
  +10%; the limit is 50 pages under 14 days, 100 for 14 days, 300 for 30 days,
  and from 30 days it grows by 10 pages per day (600 at 60 days, 900 at 90).
- Line spacing (`LINE_SPACINGS` in `lib/orderPricing.ts`): 2.0 is the base
  page (275 words); 1.5 counts as 1.5 pages and 1.0 as 2 pages.
- "Research paper for publication" (writing) has its own price per page for
  every level (`prices.publication`, default 20, Admin → Pricing); deadline,
  writer and large-order rules still apply.
- CRM (Admin → Leads, `lib/leads.ts`): leads come from uploaded lead files
  (Meta's CSV export, read in the browser by `lib/leadFile.ts`) or are added by
  hand; duplicates (same Meta lead id, email or phone) are skipped. Each lead
  has a status, a follow-up date and a timeline (notes, emails sent from the
  CRM with Reply-To `CRM_REPLY_TO` or info@eduwrites.com, WhatsApp, status
  changes). An order with the same email or phone marks the lead Ordered.
  Leads are grouped by country and language (`lib/leadMarkets.ts`: profile
  country, then form answer or import default, then a market tag like [FR]
  or "France Leads" in the form/campaign name). Each lead can hold project
  details and a quote (`leads.deal`, `lib/deal.ts`); "Create unpaid order"
  turns the quote into an unpaid order and links it (nothing is sent to the
  student). Emailing an open lead with no pending follow-up schedules one
  in 24 hours.
- Admin email (`lib/mail.ts`): Inbox (Admin → Inbox) holds emails to
  info@eduwrites.com (a GitHub Actions job, `scripts/mail-sync.mjs`, reads
  the Hostinger mailbox over IMAP every 5 minutes and sends each message
  signed with `MAIL_SYNC_SECRET` to `/api/mail/mailbox-sync`; Workers can't
  connect to imap.hostinger.com, it is on Cloudflare's network; attachments
  copied to R2; mail stays unread in Hostinger) and all
  emails sent from the admin panel (from info@, through Resend), grouped by
  the other person's address and linked to their lead. Campaigns (Admin →
  Campaigns) send one email to leads/students/a list in batches of 50, each
  with an unsubscribe link; unsubscribed addresses never get campaigns.
  Drafts (`mail_drafts`) are saved while an email is being written and
  removed once it's sent (no attachments). Junk (`mail_junk`) is per sender:
  their emails, now and later, show only in the Junk folder and never in
  the unread counts.
- Revisions after delivery (`lib/revisionWindow.ts`): the student can ask for
  a free revision for 5 days (under 50 pages), 7 days (50–100) or 14 days
  (over 100) after the latest delivery (pages = words ÷ 275). The profile and
  the delivery email show the date. A delivered order past its window is
  marked completed automatically (checked when order lists load, like the
  unpaid-order cleanup) and the student gets the completed email. "Delete
  order" in the admin order page is switched off for now
  (`DELETE_ORDER_ENABLED`).
- Reviews (`lib/reviews.ts`, Admin → Reviews): a student can review each
  completed order once (profile, `/api/orders/[id]/review`); it shows on the
  website only after the team ticks "Show on website". The reviews section
  loads published reviews in the browser (`/api/reviews`, pages are cached)
  and shows them first, newest first, then the example reviews from
  `lib/homeContent.ts`, 16 in total. Reviews are not in structured data.
- Currencies: the same price number in £ (UK, `lib/currency.ts`), € (rest of
  Europe) or $ (elsewhere). Bank transfers go to the GBP account (£ and $
  orders, $ converted with `lib/fx.ts`) or the EUR account (€ orders).
- Schema changes: add a new entry to `MIGRATIONS` in `lib/db.ts`; never edit
  an old one.
- Admin-only APIs call `requireAdmin()`; super-admin-only actions also check
  `isSuperAdmin()`. Every delete (orders, delivered files, writers, admins)
  is super-admin only, on the server and in the admin panel.
- The website is in 14 languages (en at the root, /fr /de /es /it /pt /nl
  /ar /zh /ru /tr /pl /id /sv). Arabic is right to left (`localeDir`): use
  logical classes (ms-/me-/ps-/pe-/start-/end-/text-start) on website pages.
  Pages live in `app/[lang]`; `middleware.ts` maps unprefixed paths to English.
  New text goes in `lib/i18n/dictionaries/en.ts` and in every other
  dictionary (TypeScript fails if one is missing). The admin panel, the team
  emails and stored order values stay English. Terms/Privacy text is English
  only, with a translated note.
- SEO: each service page has its own summary, "what's included" list and
  FAQs (`serviceContent` in the dictionaries), with matching JSON-LD from
  `lib/schema.ts`. Structured data must stay truthful: no invented social
  profiles, addresses or star ratings. `/llms.txt` is built from the English
  dictionary.
- Pricing page (`app/[lang]/pricing`): rendered for each visit from Admin →
  Pricing and the visitor's currency (not edge-cached), with price-list and
  FAQ structured data. `/llms.txt` and `/llms-full.txt` (`lib/llms.ts`) give
  AI assistants the facts, current prices, services and full guides.
- Blog: every article exists in all 14 languages with its own slug per
  language (`content/blog/<lang>.ts`, plus `content/blog/more/<lang>.ts` for the first 7, ids
  in `lib/blog/types.ts`), each with key takeaways and FAQs in
  `content/blog/qa/<lang>.ts`; the build fails if one is missing. Newer
  articles link to other guides as "/blog/@<id>" (replaced per language). Internal links in articles use unprefixed paths
  ("/blog/<slug>", "/services/<slug>") and are localized when rendered.
- Ads: Meta Pixel (`lib/metaPixel.ts`, dataset id is public) loads only after
  the visitor accepts the cookie banner (`components/CookieConsent.tsx`;
  "Cookie settings" in the footer reopens it). Events: PageView,
  CompleteRegistration, InitiateCheckout, Purchase. With consent the order
  keeps the Meta cookies (`orders.ad_tracking`) and `lib/metaCapi.ts` reports
  the paid order from the server (needs `META_CAPI_TOKEN`), same event id as
  the browser so it counts once.
- Speed: `cf-worker.js` (wrangler `main`) wraps the OpenNext worker and keeps
  finished website pages (prerendered, shared-cacheable HTML only) in
  Cloudflare's cache per data centre, keyed by the deployed version. Website
  pages must stay the same for every visitor: personal data, prices and
  currency are filled in by the browser. Only the text sections the browser
  needs are sent to it (`lib/i18n/clientDict.ts`).
- Deploy runs `pnpm cf:deploy` (Cloudflare Workers Builds): IndexNow compares
  the new build with the live site and submits only changed pages. The key
  file in public/ is public by design.
- This repository is public: never commit secrets. Secrets live in the
  Cloudflare dashboard.

## Commands

```bash
pnpm dev          # Next.js dev server (local D1/R2 via wrangler)
pnpm typecheck    # TypeScript
pnpm preview      # build for Cloudflare and run locally (uses .dev.vars)
pnpm deploy       # build and deploy to Cloudflare
```

Pushing to `main` deploys automatically (Cloudflare Workers Builds).
