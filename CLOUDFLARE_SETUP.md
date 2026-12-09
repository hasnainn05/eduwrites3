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
| `GOOGLE_CLIENT_ID` | Variable | From Google Cloud |
| `APP_URL` | Variable | The live address, e.g. `https://eduwrites.com` |
| `EMAIL_FROM` | Variable | e.g. `EduWrites <no-reply@eduwrites.com>` (domain verified in Resend) |
| `SUPER_ADMIN_EMAIL` | Variable | The owner's email. That account becomes super admin once its email is verified. |

Build variable (Settings → Build → Variables): `NEXT_PUBLIC_DEMO_MODE=false`.
Without it, the site shows sample data and the admin opens without a login.

Google sign-in redirect URI: `<APP_URL>/api/auth/google/callback`.

## Commands

```bash
pnpm cf:build   # build the Worker into .open-next/
pnpm preview    # build and run locally with local D1/R2 (uses .dev.vars)
pnpm deploy     # build and deploy to Cloudflare
```

For local runs, create `.dev.vars` (not committed):

```
JWT_SECRET=any-long-random-string
NEXT_PUBLIC_DEMO_MODE=false
SUPER_ADMIN_EMAIL=you@example.com
```

Without `RESEND_API_KEY`, emails (codes and reset links) are printed to the
terminal instead of being sent.

## Previews

Vercel previews have no database. They run in demo mode with sample data,
which is useful for reviewing design changes.
