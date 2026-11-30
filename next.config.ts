import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    // ponytail: /planner serves the standalone static prototype; port to React when it needs app integration
    return [{ source: "/planner", destination: "/planner.html" }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
