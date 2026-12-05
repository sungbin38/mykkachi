import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Taiwan (zh-TW) site is hidden for now; send its URLs to the Korean pages. Temporary, so not cached as permanent.
  async redirects() {
    return [
      { source: "/zh-TW", destination: "/", permanent: false },
      { source: "/zh-TW/:path*", destination: "/:path*", permanent: false },
    ];
  },
};

export default nextConfig;
