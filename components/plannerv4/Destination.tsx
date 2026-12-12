import { recommend } from "@/lib/plannerv4/recommend";
import { MONTHS } from "@/lib/plannerv4/types";
import { ErrorLine, SelectField } from "./fields";
import Interests from "./Interests";
import LoadError from "./LoadError";
import type { Planner } from "./usePlanner";

export default function Destination({ p }: { p: Planner }) {
  const { prefs, destinations } = p;
  const month = Number(prefs.month || prefs.startDate.slice(5, 7)) || null;
  const list = destinations.data ?? [];

  return (
    <>
      <label htmlFor="pv4-destination">¿Dónde quieres ir?</label>
      <input id="pv4-destination" className="ctl" list="pv4-destinations" autoComplete="off" value={prefs.destText}
        placeholder={destinations.loading ? "Cargando destinos…" : "Escribe para buscar un destino"}
        disabled={!destinations.data} onChange={(e) => p.search(e.target.value)}
        aria-invalid={!!p.errors.destination} aria-describedby={p.errors.destination ? "pv4-destination-error" : "pv4-destination-help"} />
      <datalist id="pv4-destinations">
        {list.map((d) => <option key={d.id} value={d.nombre}>{d.estado}</option>)}
      </datalist>
      <p id="pv4-destination-help" className="help">{list.length ? `${list.length} destinos disponibles.` : ""}</p>
      <ErrorLine id="pv4-destination-error">{p.errors.destination}</ErrorLine>
      {destinations.error && <LoadError message="No pudimos cargar los destinos. Revisa tu conexión." onRetry={destinations.retry} />}
      <button type="button" className="chip" aria-pressed={prefs.unsure}
        onClick={() => p.update(prefs.unsure ? { unsure: false } : { unsure: true, destId: "", destText: "" })}>
        Todavía no lo sé
      </button>

      {prefs.unsure && (
        <div className="recommender">
          <Interests value={prefs.interests} onChange={(interests) => p.update({ interests })} />
          <SelectField id="pv4-month" label="Mes del viaje (opcional)" value={month ? String(month) : ""} onChange={(v) => p.update({ month: v })}>
            <option value="">Sin definir</option>
            {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
          </SelectField>
          <SelectField id="pv4-rec-level" label="Presupuesto" value={prefs.level} onChange={(v) => p.update({ level: v as typeof prefs.level })}>
            {(p.rates.data ?? []).map((r) => <option key={r.id} value={r.id}>{r.nombre}</option>)}
          </SelectField>
          <div aria-live="polite">
            <ul className="suggestions">
              {recommend(list, { interests: prefs.interests, month, level: prefs.level }).map(({ destination: d, reasons }) => (
                <li key={d.id}>
                  <b>{d.nombre}</b> <small>{d.estado}</small>
                  <ul>{reasons.map((r) => <li key={r}>{r}</li>)}</ul>
                  <button type="button" className="btn" aria-pressed={prefs.destId === d.id}
                    onClick={() => p.update({ destId: d.id, destText: d.nombre })}>
                    {prefs.destId === d.id ? `${d.nombre} elegido` : `Elegir ${d.nombre}`}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          {prefs.interests.includes("gastronomia") && <p className="help">La gastronomía no se usa para recomendar destino, solo para armar tus días.</p>}
        </div>
      )}
    </>
  );
}
