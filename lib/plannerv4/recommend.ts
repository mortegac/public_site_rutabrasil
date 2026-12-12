import { INTERESTS, type Interest, type LevelId } from "../plannerv3/types";
import type { Destination } from "./catalog";
import { MONTHS } from "./types";

const STYLES: Record<Interest, string[]> = {
  playas: ["PLAYA"], naturaleza: ["NATURALEZA"], cultura: ["CULTURA", "CIUDAD"],
  gastronomia: [], relax: ["RELAX"], aventura: ["AVENTURA"],
};

/** ¿El mes (1-12) cae en algún rango "Mes-Mes" del texto? null si no hay rangos legibles. */
export function inSeason(text: string, month: number): boolean | null {
  const names = MONTHS.join("|");
  const ranges = [...text.matchAll(new RegExp(`(${names})\\s*-\\s*(${names})`, "gi"))];
  if (!ranges.length) return null;
  const num = (s: string) => MONTHS.findIndex((m) => m.toLowerCase() === s.toLowerCase()) + 1;
  return ranges.some((r) => {
    const from = num(r[1]!);
    const to = num(r[2]!);
    return from <= to ? month >= from && month <= to : month >= from || month <= to;
  });
}

const PRICE_WORD: Record<string, string> = { BARATO: "bajos", MEDIO: "medios", CARO: "altos" };
const PRICE_FIT: Record<LevelId, Record<string, number>> = {
  eco: { BARATO: 2, MEDIO: 0.5, CARO: -2 },
  mid: { BARATO: 0.5, MEDIO: 1.5, CARO: -0.5 },
  prem: { BARATO: 0, MEDIO: 0.5, CARO: 1 },
};

export interface Suggestion {
  destination: Destination;
  reasons: string[];
  score: number;
}

export function recommend(list: Destination[], q: { interests: Interest[]; month: number | null; level: LevelId }, top = 3): Suggestion[] {
  return list
    .map((destination): Suggestion => {
      const reasons: string[] = [];
      const hits = INTERESTS.filter(([k]) => q.interests.includes(k) && STYLES[k].some((s) => destination.estilos.includes(s)));
      let score = hits.length * 3;
      if (hits.length) reasons.push(`Coincide con tus intereses: ${hits.map(([, l]) => l).join(", ")}.`);
      const season = q.month ? inSeason(destination.mejorEpoca, q.month) : null;
      if (season !== null) {
        score += season ? 2.5 : -1;
        reasons.push(`${MONTHS[q.month! - 1]} ${season ? "está dentro" : "queda fuera"} de su mejor época (${destination.mejorEpoca}).`);
      }
      const word = PRICE_WORD[destination.nivelPrecios];
      if (word) {
        const fit = PRICE_FIT[q.level][destination.nivelPrecios] ?? 0;
        score += fit;
        reasons.push(`Precios ${word}${fit < 0 ? ": por encima del presupuesto que elegiste" : ""}.`);
      }
      return { destination, reasons, score };
    })
    .sort((a, b) => b.score - a.score || a.destination.nombre.localeCompare(b.destination.nombre, "es"))
    .slice(0, top);
}
