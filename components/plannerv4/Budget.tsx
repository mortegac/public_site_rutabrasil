import { local, longDate } from "@/lib/plannerv2/format";
import { money } from "@/lib/plannerv3/itinerary";
import { budget, unknownCount } from "@/lib/plannerv4/itinerary";
import type { Trip } from "@/lib/plannerv4/types";
import LoadError from "./LoadError";
import type { Planner } from "./usePlanner";

export default function Budget({ p, trip }: { p: Planner; trip: Trip }) {
  if (p.rates.error) return <LoadError message="No pudimos cargar las tarifas para estimar el presupuesto." onRetry={p.rates.retry} />;
  if (!p.rate) return <p className="muted" role="status">Cargando tarifas…</p>;

  const people = trip.prefs.adults + trip.prefs.kids;
  const b = budget(trip.plan, people, p.rate);
  const unknown = unknownCount(trip.plan);
  const currency = p.prefs.currency;
  const fx = currency === "BRL" ? null : p.fx.data ?? null;
  const rows = [
    ["Alojamiento", b.lodging], ["Comida", b.food], ["Transporte", b.transport],
    ["Actividades", b.activities], ["Imprevistos", b.extra], ["Total del grupo", b.total],
  ] as const;

  return (
    <section className="budget" aria-label="Presupuesto estimado del grupo">
      <h3>Presupuesto estimado para {people} {people === 1 ? "persona" : "personas"}</h3>
      <dl>
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{money(value)}{fx && <small>{local(value, fx)}</small>}</dd>
          </div>
        ))}
      </dl>
      <p className="help">
        Nivel {p.rate.nombre}: {b.rooms} {b.rooms === 1 ? "habitación" : "habitaciones"} por {b.nights} {b.nights === 1 ? "noche" : "noches"};
        comida y transporte local por persona y día; {Math.round(p.rate.imprevistosPct * 100)} % de imprevistos.
        No incluye vuelos. Es una estimación, no una tarifa confirmada.
        {trip.prefs.kids > 0 && " No tenemos tarifas infantiles: cada niño se calcula como un adulto."}
        {unknown > 0 && ` ${unknown === 1 ? "1 actividad tiene precio por confirmar y no está sumada" : `${unknown} actividades tienen precio por confirmar y no están sumadas`}.`}
      </p>
      <p className="help" aria-live="polite">
        {currency === "BRL" ? "Valores en reales (BRL)."
          : fx ? `Conversión a ${currency} con la tasa del ${longDate(fx.fechaActualizacion)}.`
            : p.fx.loading ? `Cargando la conversión a ${currency}…`
              : `Conversión a ${currency} no disponible; mostramos reales.`}
      </p>
      {p.fx.error && <LoadError message={`No pudimos consultar la conversión a ${currency}.`} onRetry={p.fx.retry} />}
    </section>
  );
}
