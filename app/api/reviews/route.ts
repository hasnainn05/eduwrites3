import { NextResponse } from "next/server";
import { handle } from "@/lib/auth";
import { publishedReviews } from "@/lib/reviews";

export const dynamic = "force-dynamic";

/**
 * Website: reviews the team published, newest first. The pages themselves are
 * cached, so the reviews section asks for these in the browser.
 */
export const GET = handle(async () => {
  const reviews = await publishedReviews().catch(() => []);
  return NextResponse.json(
    { reviews },
    { headers: { "cache-control": "public, max-age=60, s-maxage=60" } },
  );
});
