import type { NextConfig } from "next";
import { localeRedirects } from "./lib/locales";

// /planner es la landing (app/planner); el planificador estático queda en /planner.html.

const nextConfig: NextConfig = {
  async headers() {
    // El planificador estático sigue accesible (borradores y #trip=) pero no debe competir con la landing.
    return [{ source: "/planner.html", headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }] }];
  },
  async redirects() {
    // Enlaces antiguos del aviso de privacidad (nombre mal escrito y el que usaba la PWA).
    return [
      // Portada según el país (Vercel) o la elección guardada.
      ...localeRedirects(),
      { source: "/aviso-de-privacidade", destination: "/aviso-de-privacidad", permanent: true },
      { source: "/privacidad", destination: "/aviso-de-privacidad", permanent: true },
    ];
  },
  cacheComponents: true,
  experimental: { globalNotFound: true },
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
