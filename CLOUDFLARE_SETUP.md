# Running EduWrites on Cloudflare

The site runs on **Cloudflare Workers** (Workers Paid plan) using the
`@opennextjs/cloudflare` adapter.

| What | Cloudflare product | Binding |
| --- | --- | --- |
| Website, admin and API | Workers | — |
| Users, orders, writers, prices | D1 database `eduwrites-db` | `DB` |
| Order files and delivered files | R2 bucket `eduwrites-files` | `FILES` |

Tables are created by the app on first use (`lib/db.ts`), so there is no
migration step. The database and bucket are created automatically on the
first deploy (they have no ids in `wrangler.jsonc`).

## Settings

Set these in **Workers & Pages → eduwrites → Settings → Variables and Secrets**.

| Name | Type | Value |
| --- | --- | --- |
| `JWT_SECRET` | Secret | A long random string (signs login sessions) |
| `RESEND_API_KEY` | Secret | From resend.com (sends verification and reset emails) |
| `GOOGLE_CLIENT_SECRET` | Secret | From Google Cloud (Continue with Google) |
| `FACEBOOK_APP_SECRET` | Secret | From Meta for Developers → App settings → Basic (Continue with Facebook) |
| `APP_URL` | Variable | The live address, e.g. `https://eduwrites.com` |
| `EMAIL_FROM` | Variable | e.g. `EduWrites <no-reply@eduwrites.com>` (domain verified in Resend) |
| `SUPER_ADMIN_EMAIL` | Secret | The owner's email. That account becomes super admin once its email is verified. |
| `STRIPE_SECRET_KEY` | Secret | Stripe → Developers → API keys: `sk_test_…` to test, `sk_live_…` to take real payments. Without it, orders are placed without payment. |
| `STRIPE_WEBHOOK_SECRET` | Secret | `whsec_…` of the Stripe webhook below |
| `RESEND_WEBHOOK_SECRET` | Secret | `whsec_…` of the Resend receiving webhook below (Admin → Inbox) |
| `CF_ANALYTICS_TOKEN` | Secret | Cloudflare API token with Account → **Account Analytics: Read**, for website visits on Admin → Overview |
| `META_CAPI_TOKEN` | Secret | Optional. Meta Conversions API access token (Events Manager → the EduWrites dataset → Settings → Conversions API → Generate access token). Paid orders placed with cookie consent are then reported to Meta from the server |
| `META_TEST_EVENT_CODE` | Text | Optional, for testing only: Events Manager's test code, so server events show under Test events. Remove after testing |
| `CRM_REPLY_TO` | Variable | Optional. The business inbox (default `info@eduwrites.com`); admin emails are sent from it |

`GOOGLE_CLIENT_ID` is public and set in `wrangler.jsonc`.

Google sign-in redirect URI: `<APP_URL>/api/auth/google/callback`.
Facebook sign-in: `FACEBOOK_APP_ID` is public and set in `wrangler.jsonc`; the
Meta app's Valid OAuth Redirect URI is `<APP_URL>/api/auth/facebook/callback`
(permissions: public_profile, email; data deletion: `/privacy#data-deletion`).

### Stripe payments

"Proceed to pay" saves the order as **Awaiting payment** (shown under Pending
orders) and opens Stripe Checkout. Once Stripe confirms the payment, either
when the student returns or through the webhook, the order goes straight to
Active and the confirmation and team emails go out.
Unpaid orders are cancelled after 7 days; the team can also mark an order paid.

Webhook (Stripe → Developers → Webhooks → Add endpoint), in test and in live mode:

- URL: `<APP_URL>/api/stripe/webhook`
- Events: `checkout.session.completed`, `checkout.session.async_payment_succeeded`
- Copy its signing secret into `STRIPE_WEBHOOK_SECRET`.

Test card: `4242 4242 4242 4242`, any future date, any CVC. Test and live
mode have separate keys and webhook secrets: switch both together.

### Admin email (Inbox and Campaigns)

Emails written in the admin panel (Inbox, Leads, Campaigns) are sent through
Resend from info@eduwrites.com, so replies come back to that mailbox
(at Hostinger). To see those replies, and all other mail to info@, in
Admin → Inbox gets them from the Hostinger mailbox through a GitHub job
(`.github/workflows/mail-sync.yml`, `scripts/mail-sync.mjs`): every 5 minutes
(GitHub sometimes starts it a few minutes late) it logs in to
info@eduwrites.com at imap.hostinger.com:993, sends new emails (with
attachments) signed to `/api/mail/mailbox-sync`, and leaves them unread in
Hostinger. The Worker can't do this itself: imap.hostinger.com is on
Cloudflare's network, and Workers may not open connections to it. No DNS
change or forwarding is needed. Settings:

| Name | Where | What |
|------|-------|------|
| `MAIL_SYNC_SECRET` | Cloudflare secret **and** GitHub Actions secret | The same long random value in both places |
| `IMAP_PASSWORD` | GitHub Actions secret | The info@eduwrites.com mailbox password |
| `IMAP_USER` / `IMAP_HOST` / `SITE_URL` | GitHub Actions variables | Optional, defaults `info@eduwrites.com` / `imap.hostinger.com` / `https://eduwrites.com` |

GitHub: repository → Settings → Secrets and variables → Actions. "Run
workflow" on the Actions page ("Mailbox check") checks at once. Job logs are
public (public repository), so the script prints counts only.

The first check imports the last 14 days. Don't turn on Cloudflare Email
Routing for `eduwrites.com`: it would replace the Hostinger MX records.
(The Worker also accepts Email Routing messages and the older Resend
receiving webhook, if one is ever needed.) Admin → Inbox shows when the last
check ran, and any problem (for example a changed mailbox password).

Campaign emails carry an unsubscribe link (`/unsubscribe`, also one-click in
mail apps); unsubscribed addresses are left out of later campaigns. Resend's
plan limits apply; a campaign that hits the daily limit pauses and can be
continued.

### Bank transfer

Admin → Payments: switch on "Offer bank transfer" and paste the
GBP and EUR account details (e.g. from Wise). £ orders (UK) and $ orders pay
into the GBP account ($ shown converted to £ at the day's rate, from public
ECB rates via frankfurter.app, cached 12 hours); € orders pay into the EUR
account. They are stored in the database, not in this repository. With both card
and bank transfer on, the student chooses at checkout. A bank transfer order
stays "Awaiting payment" until the student uploads the receipt in their
profile; it then shows in Pending with "Receipt to check". "Confirm payment &
start" moves it to Active; "Reject receipt" emails the student to send it again.

## Commands

```bash
pnpm cf:build   # build the Worker into .open-next/
pnpm preview    # build and run locally with local D1/R2 (uses .dev.vars)
pnpm deploy     # build and deploy to Cloudflare
```

For local runs, create `.dev.vars` (not committed):

```
JWT_SECRET=any-long-random-string
SUPER_ADMIN_EMAIL=you@example.com
```

Without `RESEND_API_KEY`, emails (codes and reset links) are printed to the
terminal instead of being sent.

## Deploys

Every push to `main` is built and deployed by Cloudflare Workers Builds
(build command `npx opennextjs-cloudflare build`, deploy command
`npx opennextjs-cloudflare deploy`).
