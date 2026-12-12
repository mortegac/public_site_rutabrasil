import { money, perPersonDay } from "@/lib/plannerv3/itinerary";
import { PACES, type PaceId } from "@/lib/plannerv3/types";
import DayCard from "./DayCard";
import LoadState from "./LoadState";
import type { Planner } from "./usePlanner";

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export default function Itinerary({ p, onExport }: { p: Planner; onExport: () => void }) {
  const s = p.settings;
  const who = plural(s.adults, "adulto", "adultos") + (s.kids ? ` y ${plural(s.kids, "niño", "niños")}` : "");
  const load = !p.destination ? p.destinations : p.places;

  return (
    <section className="card" aria-labelledby="pv3-h2">
      <div className="step">
        <span className="n">2</span><h2 id="pv3-h2">Tu itinerario</h2>
        <small aria-live="polite"><span key={p.status} className={p.status ? "flash" : undefined}>{p.status || "Se actualiza al instante"}</span></small>
      </div>
      <p className="summary">{p.destination?.nombre ?? "Destino"} · {s.days} días · {who}</p>

      <div className="field">
        <span className="lbl">Presupuesto</span>
        {p.rates.data ? (
          <div className="chips seg" role="group" aria-label="Nivel de presupuesto">
            {p.rates.data.map((r) => (
              <button key={r.id} type="button" className="chip" aria-pressed={s.level === r.id}
                onClick={() => p.change({ level: r.id }, "nivel", r.nombre, "Presupuesto recalculado")}>
                {r.nombre}<small>≈ {money(perPersonDay(r))} por persona al día</small>
              </button>
            ))}
          </div>
        ) : <LoadState error={p.rates.error} what="las tarifas" retry={p.rates.retry} />}
      </div>
      <div className="field">
        <span className="lbl">Ritmo</span>
        <div className="chips seg" role="group" aria-label="Ritmo del viaje">
          {(Object.keys(PACES) as PaceId[]).map((id) => (
            <button key={id} type="button" className="chip" aria-pressed={s.pace === id}
              onClick={() => p.change({ pace: id }, "ritmo", PACES[id].name, "Ritmo recalculado")}>
              {PACES[id].name}<small>{PACES[id].slots.length} actividades al día</small>
            </button>
          ))}
        </div>
        <p className="hint">Cambiar un ajuste recalcula el itinerario y reemplaza tus cambios manuales. Si pasa, podrás deshacerlo.</p>
      </div>

      <div className="days">
        {p.days ? p.days.map((items, day) => <DayCard key={day} p={p} items={items} day={day} />)
          : p.catalog && !p.catalog.length ? <p className="hint">Todavía no tenemos actividades para {p.destination?.nombre}. Elige otro destino.</p>
          : <LoadState error={load.error} what="las actividades" retry={load.retry} />}
      </div>

      <div className="foot">
        <button type="button" className="btn ghost" onClick={onExport}>Exportar en PDF</button>
        <span className="hint">Itinerario estimado. No confirma disponibilidad, horarios ni precios.</span>
      </div>
    </section>
  );
}
