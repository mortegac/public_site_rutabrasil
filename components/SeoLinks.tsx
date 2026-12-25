"use client";

// Canónica, og:url y hreflang de cualquier página según su ruta (React los sube a <head>).
import { usePathname } from "next/navigation";
import { localeByPath, localHref, pageLanguages, stripLocale } from "@/lib/locales";
import { SITE_URL } from "@/lib/site";

export default function SeoLinks() {
  const pathname = usePathname();
  const path = stripLocale(pathname);
  if (path.startsWith("/viaje/")) return null; // enlaces privados de cada persona
  const l = localeByPath(pathname);
  const url = (p: string) => `${SITE_URL}${p === "/" ? "" : p}`;
  const self = url(l ? localHref(path, pathname) : path);
  return (
    <>
      <link rel="canonical" href={self} />
      <meta property="og:url" content={self} />
      {Object.entries(pageLanguages(path)).map(([lang, p]) => <link key={lang} rel="alternate" hrefLang={lang} href={url(p)} />)}
    </>
  );
}
