import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  // Allow search engines to index the portfolio pages and assets.
  headers() {
    return [{
      source: "/:path*",
      headers: [{ key: "X-Robots-Tag", value: "index, follow" }],
    }];
  },
  redirects() {
    return [{ source: "/portfolio", destination: "/", permanent: true }];
  },
};

export default config;
