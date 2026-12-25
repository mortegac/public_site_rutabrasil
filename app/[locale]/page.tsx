import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import LocaleSection from "@/components/sections/LocaleSection";
import { localeBySlug, type Locale } from "@/lib/locales";
import { fetchRate } from "@/lib/rates";

type Props = { params: Promise<{ locale: string }> };

const IMAGE = { url: "/og-image.jpg", width: 1200, height: 630, alt: "Ruta Brasil — playas, rutas y vida en Brasil" };

// La portada de un país tiene título propio; la general usa el del layout.
function countryMetadata(l: Locale): Metadata {
  const title = `Viaja a Brasil desde ${l.name}: documentos, cambio y planificador`;
  const description = `Qué documento necesitas, cuánto vale el real en ${l.currency}, vuelos desde ${l.city} y planificador de viaje a Brasil.`;
  return {
    title, description,
    // Next reemplaza (no combina) estos bloques del layout: la imagen se declara de nuevo.
    openGraph: { title, description, locale: `es_${l.country}`, type: "website", siteName: "Ruta Brasil", images: [IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [IMAGE.url] },
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = localeBySlug((await params).locale);
  return l ? countryMetadata(l) : {};
}

export default async function Home({ params }: Props) {
  const l = localeBySlug((await params).locale);
  if (!l) return <HomePage />;
  return <HomePage origin={l.country.toLowerCase()} intro={<LocaleSection locale={l} rate={await fetchRate(l.currency)} />} />;
}
