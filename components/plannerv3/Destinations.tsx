import { useState } from "react";
import type { DestinationSummary } from "@/lib/plannerv2/api";
import type { Interest } from "@/lib/plannerv3/types";
import LoadState from "./LoadState";
import type { Planner } from "./usePlanner";

const REGIONS: Record<string, string> = {
  NORTE: "Norte", NORDESTE: "Nordeste", CENTRO_OESTE: "Centro-Oeste", SUDESTE: "Sudeste", SUL: "Sur",
};
const STYLES: Record<Interest, string> = {
  playas: "PLAYA", naturaleza: "NATURALEZA", cultura: "CULTURA", gastronomia: "CIUDAD", relax: "RELAX", aventura: "AVENTURA",
};
const regionOf = (d: DestinationSummary) => REGIONS[d.macroregion ?? ""] ?? "Otras regiones";
const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export default function Destinations({ p }: { p: Planner }) {
  const [query, setQuery] = useState("");
  const [unsure, setUnsure] = useState(false);
  const { data, error, retry } = p.destinations;
  const q = plain(query.trim());
  const matches = (data ?? []).filter((d) => !q || plain(d.nombre).includes(q) || plain(regionOf(d)).includes(q));
  const groups = [...Object.values(REGIONS), "Otras regiones"]
    .map((region) => ({ region, list: matches.filter((d) => regionOf(d) === region) }))
    .filter((g) => g.list.length);

  const wanted = p.settings.interests.map((i) => STYLES[i]);
  const score = (d: DestinationSummary) => d.estilos.filter((s) => wanted.includes(s)).length;
  const suggested = [...(data ?? [])].filter((d) => score(d) > 0).sort((a, b) => score(b) - score(a)).slice(0, 8);

  const chip = (d: DestinationSummary) => (
    <button key={d.id} type="button" className="chip" aria-pressed={p.destination?.id === d.id}
      onClick={() => p.destination?.id !== d.id && p.change({ destId: d.id }, "destino", d.nombre, `Itinerario recalculado para ${d.nombre}`)}>
      {d.nombre}
    </button>
  );

  return (
    <div className="field first">
      <label htmlFor="pv3-q">Destino</label>
      <input id="pv3-q" className="search" type="search" autoComplete="off" placeholder="Busca un destino, por ejemplo Río"
        value={query} onChange={(e) => { setQuery(e.target.value); setUnsure(false); }} />
      {!data ? <LoadState error={error} what="los destinos" retry={retry} /> : (
        <div className="dests">
          {groups.map((g) => (
            <div key={g.region}>
              <div className="region">{g.region}</div>
              <div className="chips">{g.list.map(chip)}</div>
            </div>
          ))}
        </div>
      )}
      {data && !matches.length && (
        <>
          <p className="hint" role="status">No hay coincidencias</p>
          <button type="button" className="chip" aria-expanded={unsure} onClick={() => setUnsure(true)}>Aún no sé</button>
          {unsure && (
            <>
              <p className="hint">Según tus intereses, podrían gustarte:</p>
              <div className="chips">{suggested.map(chip)}</div>
            </>
          )}
        </>
      )}
    </div>
  );
}
