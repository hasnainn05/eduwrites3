import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The blog was removed; send old links and search results to the home page.
  async redirects() {
    return [
      // Orders now live on the profile page.
      { source: "/orders", destination: "/profile", permanent: true },
      { source: "/blog", destination: "/", permanent: true },
      { source: "/blog/:path*", destination: "/", permanent: true },
      // Proofreading pages were folded into the Editing tab of each service.
      { source: "/services/proofreading", destination: "/order?type=editing", permanent: true },
      ...["essay", "assignment", "thesis", "dissertation"].map((s) => ({
        source: `/services/${s}-proofreading`,
        destination: `/services/${s}`,
        permanent: true,
      })),
      { source: "/services/research-proofreading", destination: "/services/research", permanent: true },
    ];
  },
};

export default nextConfig;

// Lets `next dev` use local copies of the Cloudflare database and file bucket.
if (process.env.NODE_ENV === "development") {
  import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev());
}
