import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { unoptimized: true },

  /**
   * The site has exactly three public content routes. The root URL has no page of
   * its own: the server answers "/" with a permanent HTTP 301 to /privacy-policy
   * before any HTML is rendered.
   */
  async redirects() {
    return [{ source: "/", destination: "/privacy-policy", statusCode: 301 }];
  },
};

export default nextConfig;
