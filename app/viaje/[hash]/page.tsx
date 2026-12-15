import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import ShareActions from "./ShareActions";
import {
  decodeTripHash,
  fetchSharedTrip,
  formatBRL,
} from "@/lib/sharedTrip";

// Shared trips are fetched per-request from AppSync; no prerender possible
export const instant = false;

/* ══════════════════════════════════════════════
   METADATA (OG tags for WhatsApp / social previews)
══════════════════════════════════════════════ */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ hash: string }>;
}): Promise<Metadata> {
  const { hash } = await params;
  const id = decodeTripHash(hash);
  const trip = id ? await fetchSharedTrip(id) : null;

  if (!trip) {
    return { title: "Viaje no encontrado | Ruta Brasil" };
  }

  const title = `Mi viaje a ${trip.destino} · ${trip.dias} días`;
  const description = `Itinerario día a día por ${trip.destino}${
    trip.presupuestoTotalBRL
      ? ` con presupuesto estimado de ${formatBRL(trip.presupuestoTotalBRL)}`
      : ""
  }. Creado gratis con el planificador de rutabrasil.co.`;

  return {
    title,
    description,
    // Contenido creado por usuarios: se puede compartir, pero no se indexa.
    robots: { index: false, follow: false },
    alternates: { canonical: `/viaje/${hash}` },
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary", title, description },
  };
}

/* ══════════════════════════════════════════════
   PAGE
══════════════════════════════════════════════ */
export default async function SharedTripPage({
  params,
}: {
  params: Promise<{ hash: string }>;
}) {
  const { hash } = await params;
  const id = decodeTripHash(hash);
  if (!id) notFound();

  const trip = await fetchSharedTrip(id);
  if (!trip) notFound();

  const viajeros = (trip.adultos ?? 0) + (trip.ninos ?? 0);
  const diasConActividades = trip.itinerario.filter(
    (d) => d.actividades.length > 0
  );

  return (
    <>
      <Navbar />

      {/* Header */}
      <header className="bg-brand text-white pt-[150px] pb-12 px-[5%]">
        <div className="max-w-[900px] mx-auto">
          <p className="text-gold text-xs font-bold tracking-widest uppercase mb-3">
            VIAJE COMPARTIDO · RUTABRASIL.CO
          </p>
          <h1 className="font-heading font-extrabold text-[clamp(30px,5vw,48px)] leading-tight mb-4">
            {trip.destino}{" "}
            <span className="text-gold">· {trip.dias} días</span>
          </h1>
          <div className="flex flex-wrap gap-2 text-sm">
            {trip.paisOrigen && <Chip>Desde {trip.paisOrigen}</Chip>}
            {viajeros > 0 && (
              <Chip>
                {viajeros} {viajeros === 1 ? "viajero" : "viajeros"}
              </Chip>
            )}
            {trip.ritmo && <Chip>Ritmo {trip.ritmo.toLowerCase()}</Chip>}
            {trip.presupuestoTotalBRL ? (
              <Chip gold>
                Presupuesto {formatBRL(trip.presupuestoTotalBRL)}
              </Chip>
            ) : null}
          </div>
        </div>
      </header>

      <main className="bg-cream px-[5%] py-12">
        <div className="max-w-[900px] mx-auto">
          {/* Share actions */}
          <div className="mb-12">
            <ShareActions destino={trip.destino} dias={trip.dias} />
          </div>

          {/* Ruta simplificada */}
          <section aria-labelledby="ruta-title" className="mb-14">
            <p className="text-teal text-xs font-bold tracking-widest uppercase mb-2">
              RUTA SIMPLIFICADA
            </p>
            <h2
              id="ruta-title"
              className="font-heading font-extrabold text-ink text-[26px] mb-6"
            >
              Tu viaje de un vistazo
            </h2>
            <ol className="relative">
              {trip.itinerario.map((d, i) => (
                <li key={d.dia} className="flex gap-4">
                  <div className="flex flex-col items-center w-8 shrink-0">
                    <span className="w-8 h-8 rounded-full bg-brand text-white font-heading font-bold text-sm flex items-center justify-center">
                      {d.dia}
                    </span>
                    {i < trip.itinerario.length - 1 && (
                      <span className="flex-1 w-[2px] bg-[#c6ddce] mt-1.5 rounded min-h-[18px]" />
                    )}
                  </div>
                  <div className="pb-5 min-w-0">
                    <p className="text-teal text-[10px] font-bold tracking-[1.5px] uppercase">
                      Día {d.dia}
                    </p>
                    <p className="font-heading font-bold text-ink text-lg leading-snug">
                      {d.tema || "Día libre"}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Itinerario detallado */}
          {diasConActividades.length > 0 && (
            <section aria-labelledby="detalle-title" className="mb-14">
              <p className="text-teal text-xs font-bold tracking-widest uppercase mb-2">
                VERSIÓN DETALLADA
              </p>
              <h2
                id="detalle-title"
                className="font-heading font-extrabold text-ink text-[26px] mb-6"
              >
                Día a día con horarios y costos
              </h2>
              <div className="flex flex-col gap-6">
                {diasConActividades.map((d) => (
                  <article
                    key={d.dia}
                    className="bg-white rounded-2xl border border-gray-100 p-6"
                  >
                    <p className="text-teal text-[10px] font-bold tracking-[1.5px] uppercase">
                      Día {d.dia}
                    </p>
                    <h3 className="font-heading font-bold text-ink text-xl mb-4">
                      {d.tema || "Día libre"}
                    </h3>
                    <ul className="flex flex-col divide-y divide-gray-100">
                      {d.actividades.map((a, idx) => (
                        <li key={idx} className="py-3 flex gap-4 items-baseline">
                          <span className="text-teal text-sm font-bold w-14 shrink-0">
                            {a.time}
                          </span>
                          <div className="min-w-0">
                            <p className="font-semibold text-ink">{a.title}</p>
                            <p className="text-muted text-sm">
                              {a.cost === null ? null : a.cost > 0 ? (
                                formatBRL(a.cost)
                              ) : (
                                <span className="inline-block bg-[#faf1f1] text-[#bf8080] border border-[#b9e0cb] font-medium text-[10.5px] tracking-[.8px] px-2 py-px rounded-xl align-[1px]">
                                  GRATIS
                                </span>
                              )}
                              {a.note ? `${a.cost === null ? "" : " · "}${a.note}` : ""}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* CTA */}
          <section className="bg-brand rounded-3xl px-8 py-10 text-center">
            <h2 className="font-heading font-extrabold text-white text-[clamp(22px,3vw,32px)] mb-3">
              ¿Quieres un viaje como este?
            </h2>
            <p className="text-brand-light text-sm mb-6 max-w-md mx-auto">
              Crea tu propia ruta por Brasil en minutos: itinerario día a día,
              presupuesto estimado y consejos locales. Gratis y sin tarjeta.
            </p>
            <Link
              href="/plannerv2"
              className="inline-block bg-gold text-brand font-bold px-8 py-3 rounded-full hover:opacity-90 transition-opacity"
            >
              Crear mi viaje gratis →
            </Link>
          </section>

          <p className="text-muted text-xs mt-8 text-center">
            Itinerario demostrativo y editable; verifica disponibilidad,
            horarios y precios antes de viajar.
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}

function Chip({
  children,
  gold,
}: {
  children: React.ReactNode;
  gold?: boolean;
}) {
  return (
    <span
      className={`inline-block rounded-full px-4 py-1.5 font-semibold ${
        gold ? "bg-gold text-brand" : "bg-white/10 text-white"
      }`}
    >
      {children}
    </span>
  );
}
