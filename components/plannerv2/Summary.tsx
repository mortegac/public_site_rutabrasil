import { totals, type Plan } from "@/lib/plannerv2/itinerary";
import { priceLabel } from "@/lib/plannerv2/format";
import type { Rate } from "@/lib/plannerv2/api";
import type { Prefs } from "@/lib/plannerv2/types";
import type { Budget } from "@/lib/plannerv2/budget";
import BudgetCard from "./BudgetCard";
import type { Loaded } from "./useLoad";

function Body({ prefs, plan, rate }: { prefs: Prefs; plan: Plan | null; rate: Rate | null }) {
  const t = plan ? totals(plan) : null;
  const stats = [
    ["Días", prefs.days || "—"],
    ["Viajeros", String((Number(prefs.adults) || 0) + (Number(prefs.children) || 0))],
    ["Ritmo", prefs.pace || "—"],
    ["Plan", "Gratis"],
  ];
  return (
    <>
      <p className="text-sm text-brand-light">{prefs.origin ? `Desde ${prefs.origin}` : "Elige tu país de origen"}</p>
      <dl className="my-4 grid grid-cols-2 gap-2">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-xl bg-white/10 p-3">
            <dt className="text-xs text-brand-light">{label}</dt>
            <dd className="m-0 font-heading text-lg font-bold break-words">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="text-sm text-brand-light">{prefs.interests.join(" · ") || "Tus intereses aparecerán aquí."}</p>
      {t && t.count > 0 && (
        <p className="mt-3 rounded-xl bg-sand p-3 text-sm text-brand">
          Actividades con precio conocido: <strong>{t.known ? priceLabel(t.total, rate) : "Precio no disponible"}</strong>
        </p>
      )}
    </>
  );
}

type SummaryProps = { prefs: Prefs; plan: Plan | null; rate: Rate | null; budget: Budget | null; tariffs: Loaded<unknown> };

export default function Summary(props: SummaryProps) {
  const card = <BudgetCard budget={props.budget} hasDestination={!!props.prefs.destinationId} loading={props.tariffs.loading} failed={!!props.tariffs.error} rate={props.rate} />;
  const title = props.prefs.destinationName || "Tu Brasil ideal";
  return (
    <>
      <div className="grid gap-3 lg:hidden">
        <details className="rounded-2xl bg-brand p-3 text-white">
          <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-2 font-bold">
            <span className="min-w-0 break-words">{title} · {props.prefs.days || "—"} días</span>
            <span className="shrink-0 text-xs text-gold">Ver resumen</span>
          </summary>
          <Body {...props} />
        </details>
        {card}
      </div>
      <div className="sticky top-28 hidden max-h-[calc(100vh-8rem)] self-start overflow-y-auto lg:grid lg:gap-4">
        {card}
        <aside aria-label="Resumen de tu viaje" className="rounded-2xl bg-brand p-6 text-white">
          <p className="text-xs font-bold uppercase tracking-widest text-gold">Tu viaje en construcción</p>
          <p className="mt-1 font-heading text-2xl font-extrabold break-words">{title}</p>
          <Body {...props} />
        </aside>
      </div>
    </>
  );
}
