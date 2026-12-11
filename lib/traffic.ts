// Admin Overview: website visits (Cloudflare Web Analytics) and sign-ups.
import { getDB } from "@/lib/db";

const DAY = 86_400_000;
const GRAPHQL = () => (process.env.CF_GRAPHQL_URL || "https://api.cloudflare.com/client/v4/graphql").replace(/\/$/, "");

export type HourVisits = { at: string; visits: number; views: number };
export type Signup = { at: string; verified: boolean; ordered: boolean };

/** Accounts created since `from` (students only), with whether they verified and ordered. */
export async function signupsSince(from: string | null): Promise<{ signups: Signup[]; total: number }> {
  const db = await getDB();
  const [rows, total] = await Promise.all([
    db
      .prepare(
        `SELECT u.created_at AS at, u.email_verified AS verified,
                EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id AND o.deleted_at IS NULL AND o.status != 'unpaid') AS ordered
           FROM users u
          WHERE u.role = 'user' ${from ? "AND u.created_at >= ?" : ""}
          ORDER BY u.created_at`,
      )
      .bind(...(from ? [from] : []))
      .all<{ at: string; verified: number; ordered: number }>(),
    db.prepare(`SELECT COUNT(*) AS n FROM users WHERE role = 'user'`).first<{ n: number }>(),
  ]);
  return {
    signups: (rows.results ?? []).map((r) => ({ at: r.at, verified: !!r.verified, ordered: !!r.ordered })),
    total: total?.n ?? 0,
  };
}

/**
 * Visits and page views per hour from Cloudflare Web Analytics, asked in
 * 30-day pieces. Null (with the reason) when it isn't set up.
 */
export async function visitsSince(from: Date, to = new Date()): Promise<{ hours: HourVisits[] | null; error?: string }> {
  const token = process.env.CF_ANALYTICS_TOKEN;
  const account = process.env.CF_ACCOUNT_ID;
  const site = process.env.CF_WEB_ANALYTICS_SITE_TAG;
  if (!token || !account || !site) return { hours: null, error: "not_configured" };
  // Web Analytics keeps about 6 months.
  const start = new Date(Math.max(from.getTime(), to.getTime() - 180 * DAY));
  const pieces: [Date, Date][] = [];
  for (let a = start.getTime(); a < to.getTime(); a += 30 * DAY) pieces.push([new Date(a), new Date(Math.min(a + 30 * DAY, to.getTime()))]);
  const query = `query ($account: string!, $site: string!, $from: Time!, $to: Time!) {
    viewer { accounts(filter: { accountTag: $account }) {
      rumPageloadEventsAdaptiveGroups(limit: 1000, filter: { siteTag: $site, datetime_geq: $from, datetime_lt: $to }, orderBy: [datetimeHour_ASC]) {
        count sum { visits } dimensions { datetimeHour }
      }
    } }
  }`;
  try {
    const results = await Promise.all(
      pieces.map(async ([a, b]) => {
        const res = await fetch(GRAPHQL(), {
          method: "POST",
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
          body: JSON.stringify({ query, variables: { account, site, from: a.toISOString(), to: b.toISOString() } }),
        });
        const j = (await res.json().catch(() => null)) as {
          data?: { viewer?: { accounts?: { rumPageloadEventsAdaptiveGroups?: { count: number; sum: { visits: number }; dimensions: { datetimeHour: string } }[] }[] } };
          errors?: { message: string }[] | null;
        } | null;
        if (!res.ok || j?.errors?.length) throw new Error(j?.errors?.[0]?.message || `HTTP ${res.status}`);
        return (j?.data?.viewer?.accounts?.[0]?.rumPageloadEventsAdaptiveGroups ?? []).map((g) => ({
          at: g.dimensions.datetimeHour,
          visits: g.sum.visits,
          views: g.count,
        }));
      }),
    );
    return { hours: results.flat() };
  } catch (err) {
    console.error("Web Analytics query failed:", err);
    return { hours: null, error: err instanceof Error ? err.message.slice(0, 200) : "failed" };
  }
}
