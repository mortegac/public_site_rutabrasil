import { Fragment, type ReactNode } from "react";
import { PLACE_PHOTOS } from "@/lib/placePhotos";
import type { TripView } from "@/lib/sharedTripView";
import rio from "@/lib/transit/rio.json";
import { dist, km, suggest, transitLink, walkMin, type TransitData } from "@/lib/transit/transit";
import { formatBRL } from "@/lib/sharedTrip";

const data = rio as unknown as TransitData;
const COLOR: Record<string, string> = { METRO: "#0b5cab", BRT: "#c0392b", VLT: "#2e8b57", TREN: "#6b4e9b", BARCA: "#0e7c86", BUS: "#b8860b" };
const NAME: Record<string, string> = { METRO: "Metro", BRT: "BRT", VLT: "VLT", TREN: "Tren", BARCA: "Barca", BUS: "Bus" };

const PATHS = {
  pin: "M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Zm0-9a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  bus: "M5 4h14v13H5zM5 11h14M8 20v-3m8 3v-3M8 14h.01M16 14h.01",
  walk: "M13 4a1 1 0 1 0 0 .01M10 21l2-6-2-3 1-4 3 2 3 1M8 12l3-4",
} as const;
const Icon = ({ name }: { name: keyof typeof PATHS }) => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={PATHS[name]} /></svg>
);
const ext = (href: string, children: ReactNode, cls = "") => (
  <a className={cls} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);
const mapsUrl = (...p: string[]) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([...p.filter(Boolean), "Brasil"].join(", "))}`;

/** Agenda de solo lectura con el mismo aspecto que la del planner (foto, transporte entre actividades). */
export default function SharedAgenda({ view, destino }: { view: TripView; destino: string }) {
  const isRio = destino.includes("Río de Janeiro");
  const fallback = view.slug ? `/destinations/${view.slug}.jpg` : "";
  return (
    <div className="space-y-8">
      {view.days.filter((d) => d.actividades.length).map((d) => (
        <div key={d.dia} className="space-y-2">
          <h3 className="font-heading font-extrabold text-ink text-2xl">Día {d.dia}{d.tema ? ` · ${d.tema}` : ""}</h3>
          <ul className="space-y-1">
            {d.actividades.map((a, i) => {
              const prev = d.actividades[i - 1];
              const shot = PLACE_PHOTOS[a.placeId];
              const src = shot ? `/places/${a.placeId}.webp` : fallback;
              const direct = prev?.at && a.at ? Math.round(dist(prev.at, a.at)) : Infinity;
              const hop = isRio && prev?.at && a.at ? suggest(prev.at, a.at, data) : null;
              const href = prev?.at && a.at ? transitLink(prev.at, a.at)
                : prev ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(`${prev.title}, ${destino}, Brasil`)}&destination=${encodeURIComponent(`${a.title}, ${destino}, Brasil`)}&travelmode=transit` : "";
              return (
                <Fragment key={i}>
                  {prev && (
                    <li className="relative ml-8 space-y-2 border-l-2 border-dashed border-[#e3d6b4] py-3 pl-8 text-sm text-ink" aria-label="Cómo llegar a la siguiente actividad">
                      {Number.isFinite(direct) && <span className="absolute left-[-1px] top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center whitespace-nowrap rounded-2xl border border-[#e3d6b4] bg-cream px-2 py-1 text-center text-[11px] font-bold leading-tight text-muted" title={`En línea recta desde ${prev.title}`}><span className="text-sm">{km(direct).split(" ")[0]}</span><span>{km(direct).split(" ")[1]}</span></span>}
                      <h4 className="flex items-center gap-2 font-bold"><Icon name="bus" /> Traslado en transporte público</h4>
                      {direct < 600 ? (
                        <p className="flex items-center gap-2 font-semibold text-brand"><Icon name="walk" /> Está cerca: unos {walkMin(direct)} min caminando</p>
                      ) : hop ? (
                        <>
                          <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: COLOR[hop.mode] ?? "#064E3B" }}>
                            <Icon name="bus" /> {NAME[hop.mode] ?? "Transporte"} {hop.line}
                          </span>
                          <ol className="list-none space-y-0.5">
                            <li>Camina {walkMin(hop.walkFrom)} min ({km(hop.walkFrom)}) hasta <b>{hop.board}</b></li>
                            <li>Bájate en <b>{hop.alight}</b></li>
                            <li>Camina {walkMin(hop.walkTo)} min ({km(hop.walkTo)}) hasta tu destino</li>
                          </ol>
                        </>
                      ) : (
                        <p>Descubre cómo llegar a tu próxima actividad en autobús o metro.</p>
                      )}
                      {direct >= 600 && ext(href, <><Icon name="pin" /> Consultar ruta en Google Maps<span className="sr-only"> (se abre en otra pestaña)</span></>,
                        "inline-flex min-h-10 items-center gap-2 rounded-full border border-brand bg-white px-4 py-2 text-sm font-semibold text-brand")}
                      <p className="text-muted text-xs">Verifica los horarios, paradas y conexiones antes de salir.</p>
                    </li>
                  )}
                  <li className="relative flex flex-col overflow-hidden rounded-2xl border border-[#e3d6b4] bg-white sm:flex-row">
                    <div className="relative h-44 w-full shrink-0 bg-sand sm:h-auto sm:w-36">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {src && <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />}
                      {shot && (
                        <div className="absolute inset-0" title={`Foto: ${shot.author} · ${shot.license}`}>
                          <span className="sr-only">Foto: {shot.author} ({shot.license})</span>
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1 space-y-1 p-4">
                      <h4 className="font-heading font-bold text-ink text-lg leading-snug">{a.time ? `${a.time} · ` : ""}{a.title}</h4>
                      <p className="text-muted text-sm">
                        {[...new Set([a.cost === null ? "Precio por confirmar" : a.cost > 0 ? `${formatBRL(a.cost)} por persona` : "Gratis", a.zona || a.placeName, a.note].filter(Boolean))].join(" · ")}
                      </p>
                      {ext(mapsUrl(a.title, a.zona, destino), <><Icon name="pin" /> Google Maps<span className="sr-only">: {a.title}</span></>,
                        "inline-flex items-center gap-1 text-sm font-bold text-brand underline")}
                    </div>
                  </li>
                </Fragment>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
