// Portada de un país: la portada general más el bloque propio. Cada app/es-xx/page.tsx la usa.
import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import LocaleSection from "@/components/sections/LocaleSection";
import { HOME_LANGUAGES, localeBySlug } from "@/lib/locales";
import { fetchRate } from "@/lib/rates";

const IMAGE = { url: "/og-image.jpg", width: 1200, height: 630, alt: "Ruta Brasil — playas, rutas y vida en Brasil" };

export function localePage(slug: string) {
  const l = localeBySlug(slug)!;
  const title = `Viaja a Brasil desde ${l.name}: documentos, cambio y planificador`;
  const description = `Qué documento necesitas, cuánto vale el real en ${l.currency}, vuelos desde ${l.city} y planificador de viaje a Brasil.`;
  const metadata: Metadata = {
    title, description,
    alternates: { canonical: `/${l.slug}`, languages: HOME_LANGUAGES },
    // Next reemplaza (no combina) estos bloques del layout: la imagen se declara de nuevo.
    openGraph: { title, description, url: `/${l.slug}`, locale: `es_${l.country}`, type: "website", siteName: "Ruta Brasil", images: [IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [IMAGE.url] },
  };
  async function Page() {
    return <HomePage origin={l.country.toLowerCase()} intro={<LocaleSection locale={l} rate={await fetchRate(l.currency)} />} />;
  }
  return { metadata, Page };
}
