import { moveItem, swapItem, type Plan } from "@/lib/plannerv2/itinerary";
import { longDate, priceLabel } from "@/lib/plannerv2/format";
import type { Rate } from "@/lib/plannerv2/api";
import { FreeDaysNote } from "./PreviewStep";
import { Icon, btnGhost } from "./ui";

export default function ItineraryTab({ plan, setPlan, travelers, rate, dated }: {
  plan: Plan; setPlan: (p: Plan) => void; travelers: number; rate: Rate | null; dated: boolean;
}) {
  return (
    <>
      <p className="mb-3 text-sm text-muted">
        Puedes cambiar y reordenar actividades solo en esta pantalla. El viaje guardado, el enlace y el correo conservan el itinerario generado originalmente.
      </p>
      {plan.freeDays > 0 && <FreeDaysNote freeDays={plan.freeDays} />}
      {plan.days.map((day, d) => (
        <article key={day.dia} className="mt-3 rounded-xl border border-brand/15 bg-white p-3 sm:p-4">
          <p className="text-xs font-bold uppercase tracking-widest text-teal">
            Día {day.dia}{dated ? ` · ${longDate(day.date)}` : ""}
          </p>
          <h3 className="mb-1! font-bold">{day.tema}</h3>
          {!day.items.length && <p className="text-sm text-muted">Sin actividades: disfruta sin prisas.</p>}
          <ul>
            {day.items.map((item, i) => (
              <li key={item.key} className="border-t border-brand/10 py-3">
                <p className="font-bold text-ink">{item.title}</p>
                <p className="text-sm text-muted">{item.isPlace ? "" : `${item.placeName} · `}{priceLabel(item.cost, rate)}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button type="button" className={`${btnGhost} inline-flex items-center gap-2 text-sm`} disabled={!plan.unused.length}
                    onClick={() => setPlan(swapItem(plan, d, i, travelers))} aria-label={`Cambiar ${item.title}`}>
                    <Icon name="swap" size={16} />Cambiar
                  </button>
                  <button type="button" className={`${btnGhost} min-w-11`} disabled={i === 0} onClick={() => setPlan(moveItem(plan, d, i, -1))} aria-label={`Subir ${item.title}`}>
                    <Icon name="up" size={16} />
                  </button>
                  <button type="button" className={`${btnGhost} min-w-11`} disabled={i === day.items.length - 1} onClick={() => setPlan(moveItem(plan, d, i, 1))} aria-label={`Bajar ${item.title}`}>
                    <Icon name="down" size={16} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </article>
      ))}
      {!plan.unused.length && <p className="mt-2 text-sm text-muted">No quedan actividades sin usar en este destino para hacer cambios.</p>}
    </>
  );
}
