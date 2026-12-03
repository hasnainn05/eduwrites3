import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The blog was removed; send old links and search results to the home page.
  async redirects() {
    return [
      { source: "/blog", destination: "/", permanent: true },
      { source: "/blog/:path*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
