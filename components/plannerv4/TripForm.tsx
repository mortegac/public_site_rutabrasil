import { useSyncExternalStore, type FormEvent } from "react";
import { todayISO } from "@/lib/plannerv2/format";
import { PACES, type LevelId, type PaceId } from "@/lib/plannerv3/types";
import { CURRENCIES, GROUPS, LIMITS, ORIGINS, TRANSPORTS, type Group, type Prefs } from "@/lib/plannerv4/types";
import Destination from "./Destination";
import { ErrorLine, NumberField, SelectField } from "./fields";
import Interests from "./Interests";
import LoadError from "./LoadError";
import type { Planner } from "./usePlanner";

const noSubscribe = () => () => {};
const noDate = () => "";

export default function TripForm({ p }: { p: Planner }) {
  const { prefs, errors, update } = p;
  // La fecha de hoy solo existe en el navegador (la página se prerenderiza).
  const today = useSyncExternalStore(noSubscribe, todayISO, noDate);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const [first] = Object.keys(await p.submit());
    if (!first) return;
    const field = form.querySelector<HTMLInputElement>(`#pv4-${first}`);
    const details = field?.closest("details");
    if (details) details.open = true;
    field?.focus();
  };

  const destination = prefs.destText || "Destino por definir";
  const count = (n: string, one: string, many: string) => `${n || "0"} ${n === "1" ? one : many}`;

  return (
    <form className="panel" noValidate onSubmit={submit} aria-labelledby="pv4-form-title">
      <div className="eyebrow">01 / TU VIAJE</div>
      <h2 id="pv4-form-title">Cuéntanos tus planes</h2>
      <Destination p={p} />

      <div className="two">
        <NumberField id="pv4-days" label="Días" value={prefs.days} min={LIMITS.days[0]} max={LIMITS.days[1]} error={errors.days} onChange={(days) => update({ days })} />
        <NumberField id="pv4-adults" label="Adultos" value={prefs.adults} min={LIMITS.adults[0]} max={LIMITS.adults[1]} error={errors.adults} onChange={(adults) => update({ adults })} />
      </div>
      <span className="lbl" id="pv4-group">¿Con quién viajas?</span>
      <div className="chips" role="group" aria-labelledby="pv4-group">
        {(Object.keys(GROUPS) as Group[]).map((g) => (
          <button key={g} type="button" className="chip" aria-pressed={prefs.group === g}
            onClick={() => update({ group: g, adults: String(GROUPS[g][0]), kids: String(GROUPS[g][1]) })}>{g}</button>
        ))}
      </div>
      <NumberField id="pv4-kids" label="Niños" value={prefs.kids} min={LIMITS.kids[0]} max={LIMITS.kids[1]} error={errors.kids} onChange={(kids) => update({ kids })} />

      <details>
        <summary>Personalizar mi viaje</summary>
        <label htmlFor="pv4-startDate">Fecha de inicio (opcional)</label>
        <input id="pv4-startDate" className="ctl" type="date" min={today} value={prefs.startDate}
          onChange={(e) => update({ startDate: e.target.value, month: "" })}
          aria-invalid={!!errors.startDate} aria-describedby={errors.startDate ? "pv4-startDate-error" : undefined} />
        <ErrorLine id="pv4-startDate-error">{errors.startDate}</ErrorLine>
        <SelectField id="pv4-origin" label="País de origen" value={prefs.origin} onChange={(origin) => update({ origin })}>
          <option value="">Sin indicar</option>
          {ORIGINS.map((o) => <option key={o}>{o}</option>)}
        </SelectField>
        <SelectField id="pv4-currency" label="Moneda de referencia" value={prefs.currency} onChange={(v) => update({ currency: v as Prefs["currency"] })}>
          {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
        </SelectField>
        <SelectField id="pv4-pace" label="Ritmo" value={prefs.pace} onChange={(v) => update({ pace: v as PaceId })}>
          {Object.entries(PACES).map(([id, pace]) => <option key={id} value={id}>{pace.name}</option>)}
        </SelectField>
        <SelectField id="pv4-level" label="Presupuesto" value={prefs.level} onChange={(v) => update({ level: v as LevelId })}>
          {(p.rates.data ?? []).map((r) => <option key={r.id} value={r.id}>{r.nombre}</option>)}
        </SelectField>
        {p.rates.error && <LoadError message="No pudimos cargar las tarifas de presupuesto." onRetry={p.rates.retry} />}
        <SelectField id="pv4-transport" label="Transporte" value={prefs.transport} onChange={(v) => update({ transport: v as Prefs["transport"] })}>
          {TRANSPORTS.map((t) => <option key={t}>{t}</option>)}
        </SelectField>
        {!prefs.unsure && <Interests value={prefs.interests} onChange={(interests) => update({ interests })} />}
      </details>

      <p className="notice" aria-live="polite">
        {destination} · {count(prefs.days, "día", "días")} · {count(prefs.adults, "adulto", "adultos")} · {count(prefs.kids, "niño", "niños")}
      </p>
      <button className="btn primary wide" type="submit" disabled={p.generation === "loading"}>
        {p.generation === "loading" ? "Creando tu viaje…" : "Crear mi viaje gratis"}
      </button>
    </form>
  );
}
