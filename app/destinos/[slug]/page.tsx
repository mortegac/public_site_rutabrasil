import PlannerLink from "@/components/planner/PlannerLink";
import { createHref } from "@/lib/plannerLinks";
import { isPlannerSlug } from "@/lib/plannerUrls";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import { DESTINATION_PHOTO_CREDITS } from "@/lib/destinationPhotos";
import Footer from "@/components/sections/Footer";
import Badge from "@/components/ui/Badge";
import PlacesMap, { MapsLink } from "@/components/ui/PlacesMap";
import { SITE_URL } from "@/lib/site";
import {
  fetchDestination,
  fetchDestinationList,
  fetchPlacesByDestino,
  fetchFoodByDestino,
  refPrice,
  formatBRLs,
  type DestinationInfo,
} from "@/lib/destinationCatalog";

// Lee params (dato de URL) fuera de Suspense; ruta bloqueante para evitar el
// aviso de navegación instantánea (PPR) de Next 16.
export const instant = false;

export async function generateStaticParams() {
  return (await fetchDestinationList()).map((d) => ({ slug: d.slug }));
}

function describe(d: DestinationInfo): string {
  const intro = d.tagline ? `${d.tagline}. ` : "";
  return `${intro}Qué hacer en ${d.name}, ${d.state} (Brasil): lugares, mapa, actividades con precios en reales y cómo llegar.`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const d = await fetchDestination(slug);
  if (!d) return { title: "Destino no encontrado" };
  const title = `Qué hacer en ${d.name}: lugares, mapa y precios`;
  return {
    title,
    description: describe(d),
    alternates: { canonical: `/destinos/${d.slug}` },
    openGraph: {
      title,
      description: describe(d),
      url: `/destinos/${d.slug}`,
      ...(d.image && { images: [{ url: d.image }] }),
    },
  };
}

const TIPO_LABEL: Record<string, string> = {
  PLAYA: "Playa", SECTOR: "Sector", MUSEO: "Museo", ATRACCION: "Atracción", PARQUE: "Parque",
};
const ACT_LABEL: Record<string, string> = {
  ENTRADA: "Entrada", TOUR: "Tour", AVENTURA: "Aventura", GASTRONOMIA: "Gastronomía", EVENTO: "Evento",
};

const FOOD_LABEL: Record<string, string> = {
  RESTAURANTE: "Restaurante", CAFE: "Café", BAR: "Bar", MUSICA_EN_VIVO: "Música en vivo",
};

export default async function DestinoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = await fetchDestination(slug);
  if (!meta) notFound();

  const [places, food] = meta.id
    ? await Promise.all([fetchPlacesByDestino(meta.id), fetchFoodByDestino(meta.id)])
    : [[], []];

  // Zonas con sus lugares (itinerario básico por zona)
  const zonas = [...new Set(places.map((p) => p.zona ?? "General"))];
  const plannerHref = createHref(
    isPlannerSlug(meta.slug) ? { destino: meta.slug } : {},
    `/plannerv2?destino=${encodeURIComponent(meta.name)}`,
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: meta.name,
    description: meta.resumen || describe(meta),
    url: `${SITE_URL}/destinos/${meta.slug}`,
    ...(meta.image && { image: `${SITE_URL}${meta.image}` }),
    ...(meta.lat != null && meta.lon != null && {
      geo: { "@type": "GeoCoordinates", latitude: meta.lat, longitude: meta.lon },
    }),
    containedInPlace: {
      "@type": "State",
      name: meta.state,
      containedInPlace: { "@type": "Country", name: "Brasil" },
    },
    includesAttraction: places.map((p) => ({
      "@type": "TouristAttraction",
      name: p.nombre,
      ...(p.descripcion && { description: p.descripcion }),
      ...(p.lat != null && p.lon != null && {
        geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lon },
      }),
    })),
  };

  return (
    <>
      <Navbar />
      <main className="bg-cream">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {/* Hero */}
        <section className="relative h-[46vh] min-h-[440px] w-full bg-brand">
          {meta.image && <Image src={meta.image} alt={meta.name} fill priority className="object-cover" sizes="100vw" />}
          {DESTINATION_PHOTO_CREDITS[meta.slug] && (
            <p className="absolute bottom-2 right-4 z-10 max-w-[70%] text-right text-[11px] text-white/85">
              Foto:{" "}
              <a href={DESTINATION_PHOTO_CREDITS[meta.slug].sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">{DESTINATION_PHOTO_CREDITS[meta.slug].author}</a>
              {" · "}
              <a href={DESTINATION_PHOTO_CREDITS[meta.slug].licenseUrl} target="_blank" rel="noopener noreferrer" className="underline">{DESTINATION_PHOTO_CREDITS[meta.slug].license}</a>
            </p>
          )}
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to top, rgba(6,78,59,.92) 0%, rgba(6,78,59,.25) 55%, rgba(6,78,59,.35) 100%)" }}
          />
          <div className="absolute inset-0 max-w-[1200px] mx-auto px-[5%] flex flex-col justify-end pb-10">
            <nav aria-label="Ruta de navegación" className="text-brand-light text-sm mb-3">
              <Link href="/" className="hover:text-white">Inicio</Link>
              <span className="mx-2">›</span>
              <Link href="/#destinos" className="hover:text-white">Destinos</Link>
              <span className="mx-2">›</span>
              <span className="text-white">{meta.name}</span>
            </nav>
            <p className="text-gold text-xs font-bold tracking-[2px] uppercase mb-1">{meta.macro} · {meta.state}</p>
            <h1 className="font-heading font-extrabold text-white text-4xl md:text-5xl leading-tight">{meta.name}</h1>
            {meta.tagline && <p className="text-brand-light text-lg mt-2 max-w-[640px]">{meta.tagline}</p>}
            <div className="flex gap-2 flex-wrap mt-4">
              {meta.price && <Badge variant="price"><span aria-label={`Nivel de precios ${meta.price.length} de 3`}>{meta.price}</span></Badge>}
              {meta.days && <Badge variant="daysOnDark">{meta.days} días ideales</Badge>}
              {meta.styles.slice(0, 3).map((s) => (
                <span key={s} className="bg-[#ffffff22] text-white text-xs font-semibold px-3 py-1 rounded-full capitalize">{s}</span>
              ))}
            </div>
          </div>
        </section>

        <div className="max-w-[1200px] mx-auto px-[5%] py-14">
          {/* Intro + CTA */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-12">
            <div className="max-w-[720px]">
              <p className="text-ink text-[17px] leading-relaxed">
                {meta.resumen ||
                  `${meta.name} es un destino de ${meta.macro}, en ${meta.state}. Aquí reunimos la información para que organices tu visita.`}
              </p>
              <dl className="mt-4 text-sm text-muted flex flex-col gap-1">
                {meta.bestSeason && <div><dt className="inline font-bold text-ink">Mejor época: </dt><dd className="inline">{meta.bestSeason}</dd></div>}
                {meta.airport && <div><dt className="inline font-bold text-ink">Aeropuerto: </dt><dd className="inline">{meta.airport}</dd></div>}
              </dl>
            </div>
            <PlannerLink
              href={plannerHref} placement="destination_guide" intent="create" destinationId={meta.slug}
              className="shrink-0 inline-flex items-center gap-2 bg-gold text-brand font-bold rounded-full px-6 py-3 no-underline hover:brightness-95 transition"
            >
              Planifica tu viaje a {meta.name} →
            </PlannerLink>
          </div>

          {[
            ["Cómo llegar", meta.comoLlegar],
            ["Lo que nadie te cuenta", meta.loQueNadieTeCuenta],
          ].map(([title, text]) =>
            text ? (
              <section key={title} className="mb-10 max-w-[820px]">
                <h2 className="font-heading font-extrabold text-ink text-2xl mb-3">{title}</h2>
                <p className="text-ink leading-relaxed">{text}</p>
              </section>
            ) : null
          )}

          <PlacesMap places={places} destino={meta.name} />

          {/* Itinerario básico por zona */}
          <section>
            <h2 className="font-heading font-extrabold text-ink text-2xl mb-2">Qué hacer en {meta.name}</h2>
            <p className="text-muted mb-6">
              {places.length > 0 && `${places.length} lugares con sus actividades y precios en reales (BRL), directo del catálogo.`}{" "}
              Arma tu itinerario día a día en el <PlannerLink href={plannerHref} placement="destination_guide" intent="create" destinationId={meta.slug} className="text-teal font-semibold">planificador</PlannerLink>.
            </p>

            {places.length === 0 ? (
              <p className="text-muted">Pronto publicaremos el detalle de actividades de este destino.</p>
            ) : (
              <div className="flex flex-col gap-8">
                {zonas.map((zona) => (
                  <div key={zona}>
                    <h3 className="font-heading font-bold text-brand text-lg mb-4 border-b border-[#e6e0cf] pb-2">{zona}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {places.filter((p) => (p.zona ?? "General") === zona).map((p) => (
                        <article key={p.id} className="bg-white rounded-xl border border-[#efe7d2] p-5">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <h4 className="font-heading font-bold text-ink text-[17px]">{p.nombre}</h4>
                            <span className="text-[10px] font-bold uppercase tracking-wide text-teal bg-[#e6f4f3] px-2 py-1 rounded-full shrink-0">{TIPO_LABEL[p.tipo] ?? p.tipo}</span>
                          </div>
                          {p.descripcion && <p className="text-muted text-sm leading-snug mb-3">{p.descripcion}</p>}
                          <MapsLink name={p.nombre} destino={meta.name} />
                          {p.activities.length > 0 && (
                            <ul className="flex flex-col gap-2 mt-3">
                              {p.activities.map((a) => (
                                <li key={a.id} className="flex items-start justify-between gap-3 text-sm border-t border-[#f2ecdd] pt-2">
                                  <span className="text-ink">
                                    {a.nombre}
                                    <span className="text-muted"> · {ACT_LABEL[a.tipo] ?? a.tipo}{a.duracion ? ` · ${a.duracion}` : ""}</span>
                                  </span>
                                  {a.prices.length > 0 && (
                                    <span className={["shrink-0 font-bold", refPrice(a) > 0 ? "text-brand" : "text-teal"].join(" ")}>
                                      {refPrice(a) > 0 ? formatBRLs(refPrice(a)) : "Gratis"}
                                    </span>
                                  )}
                                </li>
                              ))}
                            </ul>
                          )}
                          {p.activities.length === 0 && p.costoAccesoBRL != null && (
                            <p className="text-sm text-muted mt-2">{p.costoAccesoBRL > 0 ? `Acceso ${formatBRLs(p.costoAccesoBRL)}` : "Acceso gratuito"}</p>
                          )}
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {food.length > 0 && (
            <section className="mt-14">
              <h2 className="font-heading font-extrabold text-ink text-2xl mb-5">Gastronomía en {meta.name}</h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {food.map((v) => (
                  <li key={v.id} className="bg-white rounded-xl border border-[#efe7d2] p-5 text-sm">
                    <h3 className="font-heading font-bold text-ink text-[17px]">{v.nombre}</h3>
                    <p className="text-teal font-semibold mb-2">
                      {[v.tipo && (FOOD_LABEL[v.tipo] ?? v.tipo.toLowerCase().replace(/_/g, " ")), v.cocina, v.sector, v.rangoPrecio].filter(Boolean).join(" · ")}
                    </p>
                    {v.descripcion && <p className="text-muted leading-snug mb-2">{v.descripcion}</p>}
                    {v.horarios && <p className="text-muted mb-2"><span className="font-bold text-ink">Horarios:</span> {v.horarios}</p>}
                    <div className="flex flex-wrap items-center gap-4">
                      <MapsLink name={v.nombre} destino={meta.name} />
                      {([["Sitio web", v.sitioWeb], ["Reservar", v.reservaUrl], ["Ver menú", v.menuUrl]] as const).map(([label, url]) =>
                        url && /^https?:\/\//.test(url) ? (
                          <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${v.nombre} (se abre en una pestaña nueva)`} className="text-teal font-semibold underline">
                            {label}
                          </a>
                        ) : null
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* CTA final */}
          <div className="mt-14 bg-brand rounded-2xl p-8 text-center">
            <h2 className="font-heading font-extrabold text-white text-2xl mb-2">¿Listo para armar tu viaje a {meta.name}?</h2>
            <p className="text-brand-light mb-5">Crea tu itinerario día a día con presupuesto en tu moneda, gratis.</p>
            <PlannerLink href={plannerHref} placement="destination_guide" intent="create" destinationId={meta.slug} className="inline-block bg-gold text-brand font-bold rounded-full px-8 py-3 no-underline hover:brightness-95 transition">
              Crear mi ruta →
            </PlannerLink>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
