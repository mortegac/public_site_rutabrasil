import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Rastreo abierto para buscadores y asistentes de IA. Google-Extended (Gemini)
// se declara de forma explícita para que no quede duda de que está permitido.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "Google-Extended", allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
