import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import Badge from "@/components/ui/Badge";
import { ALL_DESTINATIONS } from "@/lib/destinations";
import {
  fetchDestinationBySlug,
  refPrice,
  formatBRLs,
  type CatalogActivity,
} from "@/lib/destinationCatalog";

// Lee params (dato de URL) fuera de Suspense; ruta bloqueante para evitar el
// aviso de navegación instantánea (PPR) de Next 16.
export const instant = false;

export function generateStaticParams() {
  return ALL_DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const d = ALL_DESTINATIONS.find((x) => x.slug === slug);
  if (!d) return { title: "Destino no encontrado" };
  return {
    title: `${d.name}, ${d.state}`,
    description: `${d.tagline}. Qué hacer, actividades y precios reales en ${d.name}, ${d.macro}.`,
    alternates: { canonical: `/destinos/${d.slug}` },
    openGraph: {
      title: `${d.name} — ${d.tagline}`,
      description: `Qué hacer, actividades y precios en ${d.name}, ${d.state}.`,
      images: [{ url: d.image }],
    },
  };
}

const TIPO_LABEL: Record<string, string> = {
  PLAYA: "Playa", SECTOR: "Sector", MUSEO: "Museo", ATRACCION: "Atracción", PARQUE: "Parque",
};
const ACT_LABEL: Record<string, string> = {
  ENTRADA: "Entrada", TOUR: "Tour", AVENTURA: "Aventura", GASTRONOMIA: "Gastronomía", EVENTO: "Evento",
};

function actPrice(a: CatalogActivity): string {
  const p = refPrice(a);
  return p > 0 ? formatBRLs(p) : "Gratis";
}

export default async function DestinoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = ALL_DESTINATIONS.find((d) => d.slug === slug);
  if (!meta) notFound();

  const catalog = await fetchDestinationBySlug(slug);
  const places = catalog?.places ?? [];

  // Galería: imagen principal + variaciones deterministas por lugar
  const gallery = [
    meta.image,
    ...places.slice(0, 5).map((p) => `https://picsum.photos/seed/${slug}-${encodeURIComponent(p.nombre)}/800/600`),
  ].slice(0, 6);
  while (gallery.length < 6) gallery.push(`https://picsum.photos/seed/${slug}-${gallery.length}/800/600`);

  // Zonas con sus lugares (itinerario básico por zona)
  const zonas = [...new Set(places.map((p) => p.zona ?? "General"))];

  return (
    <>
      <Navbar />
      <main className="bg-cream">
        {/* Hero */}
        <section className="relative h-[46vh] min-h-[340px] w-full">
          <Image src={meta.image} alt={meta.name} fill priority className="object-cover" sizes="100vw" />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to top, rgba(6,78,59,.92) 0%, rgba(6,78,59,.25) 55%, rgba(6,78,59,.35) 100%)" }}
          />
          <div className="absolute inset-0 max-w-[1200px] mx-auto px-[5%] flex flex-col justify-end pb-10">
            <nav className="text-brand-light text-sm mb-3">
              <Link href="/" className="hover:text-white">Inicio</Link>
              <span className="mx-2">›</span>
              <Link href="/#destinos" className="hover:text-white">Destinos</Link>
              <span className="mx-2">›</span>
              <span className="text-white">{meta.name}</span>
            </nav>
            <p className="text-gold text-xs font-bold tracking-[2px] uppercase mb-1">{meta.macro} · {meta.state}</p>
            <h1 className="font-heading font-extrabold text-white text-4xl md:text-5xl leading-tight">{meta.name}</h1>
            <p className="text-brand-light text-lg mt-2 max-w-[640px]">{meta.tagline}</p>
            <div className="flex gap-2 flex-wrap mt-4">
              <Badge variant="price">{meta.price}</Badge>
              <Badge variant="daysOnDark">{meta.days} días ideales</Badge>
              {meta.styles.slice(0, 3).map((s) => (
                <span key={s} className="bg-[#ffffff22] text-white text-xs font-semibold px-3 py-1 rounded-full capitalize">{s}</span>
              ))}
            </div>
          </div>
        </section>

        <div className="max-w-[1200px] mx-auto px-[5%] py-14">
          {/* Intro + CTA */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-12">
            <p className="text-ink text-[17px] leading-relaxed max-w-[720px]">
              {catalog?.resumen ||
                `${meta.name} es uno de los destinos destacados de ${meta.macro}. Mejor temporada: ${meta.bestSeason}. Aquí reunimos sus lugares imperdibles, actividades y precios reales para que organices tu visita.`}
            </p>
            <Link
              href={`/planner?destino=${encodeURIComponent(meta.name)}`}
              className="shrink-0 inline-flex items-center gap-2 bg-gold text-brand font-bold rounded-full px-6 py-3 no-underline hover:brightness-95 transition"
            >
              Planificar mi viaje a {meta.name} →
            </Link>
          </div>

          {/* Galería */}
          <section className="mb-14">
            <h2 className="font-heading font-extrabold text-ink text-2xl mb-5">Galería</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {gallery.map((src, i) => (
                <div key={i} className={["relative overflow-hidden rounded-xl", i === 0 ? "col-span-2 md:col-span-2 row-span-2 aspect-[4/3]" : "aspect-[4/3]"].join(" ")}>
                  <Image src={src} alt={`${meta.name} ${i + 1}`} fill className="object-cover" sizes="(max-width:768px) 50vw, 33vw" />
                </div>
              ))}
            </div>
          </section>

          {/* Itinerario básico por zona */}
          <section>
            <h2 className="font-heading font-extrabold text-ink text-2xl mb-2">Itinerario básico · qué hacer</h2>
            <p className="text-muted mb-6">
              {places.length} lugares con sus actividades y precios en reales (BRL), directo del catálogo.
              Arma tu itinerario día a día en el <Link href={`/planner?destino=${encodeURIComponent(meta.name)}`} className="text-teal font-semibold">planificador</Link>.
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
                          {p.activities.length > 0 && (
                            <ul className="flex flex-col gap-2 mt-3">
                              {p.activities.map((a) => (
                                <li key={a.id} className="flex items-start justify-between gap-3 text-sm border-t border-[#f2ecdd] pt-2">
                                  <span className="text-ink">
                                    {a.nombre}
                                    <span className="text-muted"> · {ACT_LABEL[a.tipo] ?? a.tipo}{a.duracion ? ` · ${a.duracion}` : ""}</span>
                                  </span>
                                  <span className={["shrink-0 font-bold", refPrice(a) > 0 ? "text-brand" : "text-teal"].join(" ")}>{actPrice(a)}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          {p.activities.length === 0 && (p.costoAccesoBRL ?? 0) >= 0 && (
                            <p className="text-sm text-muted mt-2">{(p.costoAccesoBRL ?? 0) > 0 ? `Acceso ${formatBRLs(p.costoAccesoBRL ?? 0)}` : "Acceso gratuito"}</p>
                          )}
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* CTA final */}
          <div className="mt-14 bg-brand rounded-2xl p-8 text-center">
            <h2 className="font-heading font-extrabold text-white text-2xl mb-2">¿Listo para armar tu viaje a {meta.name}?</h2>
            <p className="text-brand-light mb-5">Crea tu itinerario día a día con presupuesto en tu moneda, gratis.</p>
            <Link href={`/planner?destino=${encodeURIComponent(meta.name)}`} className="inline-block bg-gold text-brand font-bold rounded-full px-8 py-3 no-underline hover:brightness-95 transition">
              Crear mi ruta →
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
