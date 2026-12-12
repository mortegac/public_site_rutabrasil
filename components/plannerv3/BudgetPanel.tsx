import { useEffect, useState } from "react";
import { longDate } from "@/lib/plannerv2/format";
import { money, peopleOf, unknownCount } from "@/lib/plannerv3/itinerary";
import LoadState from "./LoadState";
import type { Planner } from "./usePlanner";

/** Diferencia del total durante 3,5 s; la primera carga no muestra nada. */
function useDelta(total: number | null) {
  const [state, setState] = useState<{ total: number | null; delta: number }>({ total: null, delta: 0 });
  if (total !== null && total !== state.total) {
    setState({ total, delta: state.total === null ? 0 : total - state.total });
  }
  useEffect(() => {
    if (!state.delta) return;
    const t = setTimeout(() => setState((s) => ({ ...s, delta: 0 })), 3500);
    return () => clearTimeout(t);
  }, [state.total, state.delta]);
  return state.delta;
}

export default function BudgetPanel({ p }: { p: Planner }) {
  const b = p.budget;
  const delta = useDelta(b ? Math.round(b.total) : null);
  const people = peopleOf(p.settings);
  const fx = p.fx.data;
  const unknown = p.days ? unknownCount(p.days) : 0;
  const rows = b && p.rate ? [
    ["Alojamiento", b.lodging], ["Alimentación", b.food], ["Transporte", b.transport],
    ["Actividades", b.activities], [`Imprevistos (${Math.round(p.rate.imprevistosPct * 100)}%)`, b.extra],
  ] as const : [];
  const failed = [p.destinations, p.places, p.rates].find((l) => l.error);

  return (
    <aside aria-label="Presupuesto del viaje">
      <section className="card bud" aria-labelledby="pv3-hb">
        <h2 id="pv3-hb">Tu viaje en números</h2>
        {!b ? <LoadState error={!!failed} what="el presupuesto" retry={() => failed?.retry()} /> : (
          <>
            <div className="total">
              {money(b.total)}
              {delta !== 0 && <span className={delta < 0 ? "delta neg" : "delta"}>{delta > 0 ? "+" : "−"} {money(Math.abs(delta))}</span>}
            </div>
            {fx && <div className="local">≈ {Math.round(b.total * fx.valorPorBRL).toLocaleString("de-DE")} {fx.moneda}</div>}
            {p.fx.error && (
              <p className="note">No pudimos cargar la tasa de cambio. <button type="button" className="linkbtn" onClick={p.fx.retry}>Reintentar</button></p>
            )}
            {p.fx.loading && <p className="note">Cargando tasa de cambio…</p>}
            <div className="bar" role="img" aria-label={`Distribución del presupuesto: ${rows.map(([n, v]) => `${n} ${money(v)}`).join(", ")}`}>
              {rows.map(([n, v], i) => <i key={n} style={{ width: `${(v / b.total) * 100}%`, background: `var(--s${i + 1})` }} />)}
            </div>
            <ul className="lines">
              {rows.map(([n, v], i) => (
                <li key={n}><span className="dot" style={{ background: `var(--s${i + 1})` }} />{n}<b>{money(v)}</b></li>
              ))}
            </ul>
            <p className="note">Por persona: {money(b.perPerson)} · {people} {people === 1 ? "viajero" : "viajeros"}</p>
            {unknown > 0 && (
              <p className="note">{unknown === 1 ? "Hay 1 actividad con precio por confirmar; no se suma" : `Hay ${unknown} actividades con precio por confirmar; no se suman`} al total.</p>
            )}
          </>
        )}
        <p className="note">
          Estimación referencial. No incluye vuelos internacionales y no es una cotización.
          {fx && ` Tasa de cambio del ${longDate(fx.fechaActualizacion)}.`}
        </p>
      </section>
      <div className="mini"><b>Siguiente paso:</b> ajusta lo que quieras. Nada de esto pide datos hasta que decidas guardar.</div>
    </aside>
  );
}
