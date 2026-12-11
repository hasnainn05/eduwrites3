import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Orders now live on the profile page.
      { source: "/orders", destination: "/profile", permanent: true },
      // Proofreading pages were folded into the Editing tab of each service.
      { source: "/services/proofreading", destination: "/order?type=editing", permanent: true },
      ...["essay", "assignment", "thesis", "dissertation"].map((s) => ({
        source: `/services/${s}-proofreading`,
        destination: `/services/${s}`,
        permanent: true,
      })),
      { source: "/services/research-proofreading", destination: "/services/research", permanent: true },
      // Admin Settings became Account; bank details moved to Payments.
      { source: "/admin/settings", destination: "/admin/account", permanent: true },
    ];
  },
};

export default nextConfig;

// Lets `next dev` use local copies of the Cloudflare database and file bucket.
if (process.env.NODE_ENV === "development") {
  import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev());
}
