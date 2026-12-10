import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The golf app was renamed (trademark); keep old links working.
      { source: "/work/dogleg", destination: "/work/schmenk-golf", permanent: true },
      // The web-studio page was retired 2026-12-10; old outreach links land on the home page.
      { source: "/web", destination: "/", permanent: false },
      { source: "/web/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
