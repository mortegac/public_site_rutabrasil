// Sugerencias de transporte público entre dos puntos. Datos: lib/transit/rio.json (export de TransportStop/Line; solo Río de Janeiro).
export type Pt = [number, number];
export interface TransitData { stops: Record<string, [string, string, number, number]>; lines: { c: string | null; n: string; m: string; o: string; s: string[] }[] }
export interface Hop { mode: string; line: string; board: string; alight: string; walkFrom: number; walkTo: number }

export const dist = (a: Pt, b: Pt) => {
  const r = Math.PI / 180, dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) ** 2;
  return 12742000 * Math.asin(Math.sqrt(h));
};
export const walkMin = (m: number) => Math.max(1, Math.round(m / 80));
export const km = (m: number) => (m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(1).replace(".", ",")} km`);

const MAX_WALK = 1200;

/** Mejor línea directa (menos caminata total) entre A y B; null si no hay. */
export function suggest(a: Pt, b: Pt, data: TransitData): Hop | null {
  let best: Hop | null = null, bestCost = Infinity;
  for (const l of data.lines) {
    let sa: [string, number] | null = null, sb: [string, number] | null = null;
    for (const id of l.s) {
      const s = data.stops[id]; if (!s) continue;
      const da = dist(a, [s[2], s[3]]), db = dist(b, [s[2], s[3]]);
      if (da <= MAX_WALK && (!sa || da < sa[1])) sa = [id, da];
      if (db <= MAX_WALK && (!sb || db < sb[1])) sb = [id, db];
    }
    if (!sa || !sb || sa[0] === sb[0] || sa[1] + sb[1] >= bestCost) continue;
    bestCost = sa[1] + sb[1];
    best = { mode: l.m, line: l.c ? `${l.c} · ${l.n}` : l.n, board: data.stops[sa[0]]![0], alight: data.stops[sb[0]]![0], walkFrom: sa[1], walkTo: sb[1] };
  }
  return best;
}

export const transitLink = (a: Pt, b: Pt) =>
  `https://www.google.com/maps/dir/?api=1&origin=${a[0]},${a[1]}&destination=${b[0]},${b[1]}&travelmode=transit`;

/** Ordena por cercanía al punto `from`; lo que no tiene coordenadas va al final, sin cambiar su orden. */
export function byDistance<T>(from: Pt | null, items: T[], at: (t: T) => Pt | undefined): (T & { _m?: number })[] {
  const withD = items.map((t) => { const p = at(t); return { t, d: from && p ? dist(from, p) : undefined }; });
  return withD.sort((x, y) => (x.d ?? Infinity) - (y.d ?? Infinity)).map(({ t, d }) => ({ ...t, _m: d }));
}
