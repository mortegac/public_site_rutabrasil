import { activitiesPerDay, totals, type Plan } from "@/lib/plannerv2/itinerary";
import type { Prefs } from "@/lib/plannerv2/types";
import type { Loaded } from "./useLoad";
import { LoadState } from "./ui";

export default function PreviewStep({ prefs, plan, places }: { prefs: Prefs; plan: Plan | null; places: Loaded<unknown> }) {
  if (!plan) return <LoadState {...places} label="los lugares del destino" />;
  const { count } = totals(plan);
  if (!count) {
    return (
      <p className="rounded-xl bg-sand p-4 font-semibold text-brand">
        Aún no tenemos lugares publicados para {prefs.destinationName}. Vuelve atrás y elige otro destino.
      </p>
    );
  }
  return (
    <>
      <p className="mb-3 text-muted">
        Una primera mirada a {prefs.destinationName}: {count} actividades reales del catálogo, hasta {activitiesPerDay(prefs.pace)} por día.
      </p>
      <ol className="grid gap-2">
        {plan.days.slice(0, 3).map((d) => (
          <li key={d.dia} className="rounded-xl border border-brand/15 bg-white p-3">
            <p className="text-xs font-bold uppercase tracking-widest text-teal">Día {d.dia}</p>
            <p className="font-bold text-ink">{d.tema}</p>
            <ul className="list-disc pl-5 text-sm text-muted">
              {d.items.map((i) => <li key={i.key}>{i.title}</li>)}
            </ul>
          </li>
        ))}
      </ol>
      {plan.days.length > 3 && <p className="mt-2 text-sm font-bold text-teal">Y {plan.days.length - 3} días más en tu itinerario.</p>}
      {plan.freeDays > 0 && <FreeDaysNote freeDays={plan.freeDays} />}
    </>
  );
}

export function FreeDaysNote({ freeDays }: { freeDays: number }) {
  return (
    <p className="mt-3 rounded-xl bg-sand p-3 text-sm text-brand">
      El catálogo no alcanza para llenar todo el viaje sin repetir: {freeDays === 1 ? "queda 1 día libre" : `quedan ${freeDays} días libres`}.
    </p>
  );
}
