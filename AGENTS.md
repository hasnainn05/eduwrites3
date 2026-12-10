# EduWrites

Academic writing service: students sign up, order and download finished
papers; the team manages orders, writers and prices in the admin panel.

Live at https://eduwrites.com on Cloudflare Workers. See CLOUDFLARE_SETUP.md
for settings, secrets and deployment.

## Stack

- Next.js 15 (App Router) + React 18 + TypeScript + Tailwind CSS 3
- Cloudflare Workers via `@opennextjs/cloudflare`
- D1 (SQLite) for data, R2 for order files, Resend for email
- Auth: email/password (bcrypt) with 6-digit email codes, Google sign-in,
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
validators/          zod schemas
types/               minimal Cloudflare binding types
```

## Rules of the road

- Never trust a price from the browser: the server recomputes it
  (`app/api/orders/route.ts`).
- Schema changes: add a new entry to `MIGRATIONS` in `lib/db.ts`; never edit
  an old one.
- Admin-only APIs call `requireAdmin()`; super-admin-only actions also check
  `isSuperAdmin()`.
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
