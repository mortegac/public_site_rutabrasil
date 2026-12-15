import type { Rate } from "@/lib/plannerv2/api";
import type { Budget } from "@/lib/plannerv2/budget";
import { local, longDate } from "@/lib/plannerv2/format";

const COLORS = ["#1a4a37", "#2f8571", "#f2c14e", "#6f9bbf", "#a9b3ad"];
const r$ = (n: number) => `R$ ${Math.round(n).toLocaleString("de-DE")}`;

/** "Tu viaje en números": se recalcula con cada cambio de las opciones del viaje. */
export default function BudgetCard({ budget, hasDestination, loading, failed, rate }: {
  budget: Budget | null; hasDestination: boolean; loading: boolean; failed: boolean; rate: Rate | null;
}) {
  return (
    <section aria-labelledby="budget-card-title" aria-live="polite" className="rounded-2xl border border-brand/15 bg-white p-5 text-ink">
      <p id="budget-card-title" className="text-xs font-bold uppercase tracking-widest text-teal">Tu viaje en números</p>
      {!budget ? (
        <p className="mt-2 text-sm text-muted">
          {failed ? "No pudimos cargar las tarifas del presupuesto. Recarga la página para reintentar."
            : !hasDestination ? "Elige un destino para ver el presupuesto estimado."
            : loading ? "Calculando tu presupuesto…" : "Completa los días y los viajeros para calcular el presupuesto."}
        </p>
      ) : (
        <>
          <p className="mt-1 font-heading text-4xl font-extrabold break-words">{r$(budget.total)}</p>
          {rate && <p className="text-sm text-muted">{local(budget.total, rate)}</p>}
          <div role="img" aria-label={`Distribución: ${budget.lines.map(([n, v]) => `${n} ${r$(v)}`).join(", ")}`} className="my-4 flex h-2.5 overflow-hidden rounded-full bg-brand/10">
            {budget.lines.map(([n, v], i) => <i key={n} style={{ width: `${(v / budget.total) * 100}%`, background: COLORS[i] }} />)}
          </div>
          <ul className="divide-y divide-brand/10">
            {budget.lines.map(([n, v], i) => (
              <li key={n} className="flex items-center gap-2 py-2">
                <span aria-hidden="true" className="size-3 shrink-0 rounded-full" style={{ background: COLORS[i] }} />
                <span className="min-w-0 flex-1">{n}</span>
                <strong>{r$(v)}</strong>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted">Por persona: {r$(budget.perPerson)} · {budget.travelers} {budget.travelers === 1 ? "viajero" : "viajeros"}</p>
          {budget.unknownActivities > 0 && (
            <p className="mt-2 text-sm text-muted">
              {budget.unknownActivities === 1 ? "Hay 1 actividad con precio por confirmar; no se suma" : `Hay ${budget.unknownActivities} actividades con precio por confirmar; no se suman`} al total.
            </p>
          )}
        </>
      )}
      <p className="mt-3 text-xs text-muted">
        Estimación referencial. No incluye vuelos internacionales y no es una cotización.
        {rate && ` Tasa de cambio del ${longDate(rate.fechaActualizacion)}.`}
      </p>
    </section>
  );
}
