import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    // ponytail: /planner serves the standalone static prototype; port to React when it needs app integration
    return [{ source: "/planner", destination: "/planner.html" }];
  },
  async redirects() {
    // Enlaces antiguos del aviso de privacidad (nombre mal escrito y el que usaba la PWA).
    return [
      { source: "/aviso-de-privacidade", destination: "/aviso-de-privacidad", permanent: true },
      { source: "/privacidad", destination: "/aviso-de-privacidad", permanent: true },
    ];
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
