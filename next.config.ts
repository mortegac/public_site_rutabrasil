import type { NextConfig } from "next";

// Con el handoff activo, /planner es la landing (app/planner) y el planificador estático queda en /planner.html.
const handoff = !["false", "0"].includes(process.env.NEXT_PUBLIC_PLANNER_PWA_HANDOFF ?? "");

const nextConfig: NextConfig = {
  async rewrites() {
    // Handoff apagado: /planner sirve el prototipo estático como antes (beforeFiles gana a app/planner).
    return handoff ? [] : { beforeFiles: [{ source: "/planner", destination: "/planner.html" }], afterFiles: [], fallback: [] };
  },
  async headers() {
    // El planificador estático sigue accesible (borradores y #trip=) pero no debe competir con la landing.
    return handoff ? [{ source: "/planner.html", headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }] }] : [];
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
