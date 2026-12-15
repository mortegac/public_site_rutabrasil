// Enriquece un viaje compartido (solo títulos) con foto, coordenadas y lugar del catálogo, para mostrarlo igual que en la PWA.
import { fetchDestinationList, fetchPlacesByDestino } from "./destinationCatalog";
import type { SharedActivity, SharedTrip } from "./sharedTrip";
import type { Pt } from "./transit/transit";

export interface ViewActivity extends SharedActivity {
  placeId: string;
  placeName: string;
  zona: string;
  at?: Pt;
}
export interface ViewDay { dia: number; tema: string; actividades: ViewActivity[] }
export interface TripView { slug: string; days: ViewDay[] }

const norm = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").trim().toLowerCase();

export async function buildTripView(trip: SharedTrip): Promise<TripView> {
  const dests = await fetchDestinationList();
  const dest = dests.find((d) => norm(d.name) === norm(trip.destino));
  const places = dest?.id ? await fetchPlacesByDestino(dest.id) : [];
  const byName = new Map<string, { placeId: string; placeName: string; zona: string; at?: Pt }>();
  for (const p of places) {
    const at: Pt | undefined = typeof p.lat === "number" && typeof p.lon === "number" ? [p.lat, p.lon] : undefined;
    const info = { placeId: p.id, placeName: p.nombre, zona: p.zona?.trim() ?? "", at };
    byName.set(norm(p.nombre), info);
    for (const a of p.activities) if (!byName.has(norm(a.nombre))) byName.set(norm(a.nombre), info);
  }
  return {
    slug: dest?.slug ?? "",
    days: trip.itinerario.map((d) => ({
      ...d,
      actividades: d.actividades.map((a) => ({ ...a, ...(byName.get(norm(a.title)) ?? { placeId: "", placeName: "", zona: "" }) })),
    })),
  };
}
