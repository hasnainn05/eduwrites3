import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/api/",
          // Account pages, in English (no prefix) and in every other language.
          ...["/profile", "/orders", "/login", "/signup", "/forgot-password", "/reset-password"].flatMap((p) => [
            p,
            `/*${p}`,
          ]),
        ],
      },
    ],
    sitemap: "https://eduwrites.com/sitemap.xml",
    host: "https://eduwrites.com",
  };
}
