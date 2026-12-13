import { activitiesPerDay, totals, type Plan } from "@/lib/plannerv2/itinerary";
import type { Prefs } from "@/lib/plannerv2/types";
import type { Rate } from "@/lib/plannerv2/api";
import Timeline from "./Timeline";
import type { Loaded } from "./useLoad";
import { LoadState } from "./ui";

export default function PreviewStep({ prefs, plan, places, rate }: { prefs: Prefs; plan: Plan | null; places: Loaded<unknown>; rate: Rate | null }) {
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
      <Timeline days={plan.days.slice(0, 3)} rate={rate} dated={!!prefs.startDate} />
      {plan.days.length > 3 && <p className="mt-2 text-sm font-bold text-teal">Y {plan.days.length - 3} días más en tu itinerario.</p>}
    </>
  );
}
