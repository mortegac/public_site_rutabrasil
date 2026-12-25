import type { MetadataRoute } from "next";
import { fetchDestinationList } from "@/lib/destinationCatalog";
import { BLOG_POSTS } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";
import { LEGAL_LINKS } from "@/lib/legal-links";
import { LOCALES } from "@/lib/locales";

const BASE = SITE_URL;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const destinations = (await fetchDestinationList()).map((d) => ({
    url: `${BASE}/destinos/${d.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogPosts = BLOG_POSTS.map((post) => ({
    url: `${BASE}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const pages: MetadataRoute.Sitemap = [
    {
      url: BASE,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    { url: `${BASE}/planner`, lastModified: new Date("2026-12-16"), changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${BASE}/vivir-en-brasil`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE}/partners`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...[
      "/destinos",
      "/sitemap",
      "/partners/afiliados",
      "/business",
      "/business/alojamientos",
      "/business/restaurantes",
      "/business/operadores-turisticos",
      "/business/transporte",
    ].map((path) => ({ url: `${BASE}${path}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...LEGAL_LINKS.map((l) => ({ url: `${BASE}${l.href}`, changeFrequency: "yearly" as const, priority: 0.2 })),
    ...destinations,
    ...blogPosts,
  ];

  // Cada página, además, en la versión de cada país.
  return pages.flatMap((p) => [p, ...LOCALES.map((l) => ({ ...p, url: `${BASE}/${l.slug}${p.url.slice(BASE.length)}` }))]);
}
