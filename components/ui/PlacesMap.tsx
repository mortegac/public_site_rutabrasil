// Mapa sin dependencias: mosaicos de OpenStreetMap dentro de un SVG, con un
// punto por lugar que abre Google Maps. La lista de lugares es la vía accesible.

const W = 800;
const H = 480;
const TILE = 256;

const mapsUrl = (name: string, destino: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, ${destino}, Brasil`)}`;

export function MapsLink({ name, destino }: { name: string; destino: string }) {
  return (
    <a
      href={mapsUrl(name, destino)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ver ${name} en Google Maps (se abre en una pestaña nueva)`}
      className="inline-flex items-center gap-1 text-sm text-teal font-semibold"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
      Ver en Google Maps
    </a>
  );
}

// Web Mercator, coordenadas en 0..1
const projectX = (lon: number) => (lon + 180) / 360;
const projectY = (lat: number) => {
  const s = Math.sin((lat * Math.PI) / 180);
  return 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI);
};

interface MapPlace { id: string; nombre: string; lat?: number | null; lon?: number | null }

export default function PlacesMap({ places, destino }: { places: MapPlace[]; destino: string }) {
  const points = places.flatMap((p) =>
    p.lat && p.lon ? [{ ...p, x: projectX(p.lon), y: projectY(p.lat) }] : []
  );
  if (!points.length) return null;

  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const [minX, maxX, minY, maxY] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  // Zoom máximo en el que todos los puntos caben con margen
  let zoom = 14;
  while (zoom > 3 && ((maxX - minX) * TILE * 2 ** zoom > W - 60 || (maxY - minY) * TILE * 2 ** zoom > H - 60)) zoom--;
  const size = TILE * 2 ** zoom;
  const left = ((minX + maxX) / 2) * size - W / 2;
  const top = ((minY + maxY) / 2) * size - H / 2;

  const tiles: { x: number; y: number }[] = [];
  for (let x = Math.floor(left / TILE); x * TILE < left + W; x++)
    for (let y = Math.floor(top / TILE); y * TILE < top + H; y++) tiles.push({ x, y });

  return (
    <section className="mb-14">
      <h2 className="font-heading font-extrabold text-ink text-2xl mb-3">Mapa de {destino}</h2>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-xl bg-sand" role="group" aria-label={`Mapa con ${points.length} lugares de ${destino}`}>
        {tiles.map((t) => (
          <image key={`${t.x}-${t.y}`} href={`https://tile.openstreetmap.org/${zoom}/${t.x}/${t.y}.png`} x={t.x * TILE - left} y={t.y * TILE - top} width={TILE} height={TILE} />
        ))}
        {points.map((p) => (
          <a key={p.id} href={mapsUrl(p.nombre, destino)} target="_blank" rel="noopener noreferrer" aria-label={`${p.nombre} en Google Maps (se abre en una pestaña nueva)`}>
            <title>{p.nombre}</title>
            <circle cx={p.x * size - left} cy={p.y * size - top} r="7" className="fill-brand stroke-white hover:fill-teal focus:fill-teal" strokeWidth="2" />
          </a>
        ))}
      </svg>
      <p className="text-xs text-muted mt-2">
        Toca un punto para abrirlo en Google Maps. Mapa: ©{" "}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">colaboradores de OpenStreetMap</a>
      </p>
    </section>
  );
}
