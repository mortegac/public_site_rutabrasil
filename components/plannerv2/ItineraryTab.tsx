import { moveItem, reorderItem, swapItem, type Plan } from "@/lib/plannerv2/itinerary";
import type { Rate } from "@/lib/plannerv2/api";
import Timeline from "./Timeline";
import { Icon, btnGhost } from "./ui";

export default function ItineraryTab({ plan, setPlan, travelers, rate, dated }: {
  plan: Plan; setPlan: (p: Plan) => void; travelers: number; rate: Rate | null; dated: boolean;
}) {
  return (
    <>
      <p className="mb-3 text-sm text-muted">
        Puedes cambiar y reordenar actividades solo en esta pantalla. El viaje guardado, el enlace y el correo conservan el itinerario generado originalmente.
      </p>
      <Timeline days={plan.days} rate={rate} dated={dated}
        onReorder={(d, from, to) => setPlan(reorderItem(plan, d, from, to))}
        actions={(d, i) => {
          const items = plan.days[d]!.items;
          const { title } = items[i]!;
          return (
            <div className="mt-2 flex flex-wrap gap-2">
              <button type="button" className={`${btnGhost} inline-flex items-center gap-2 text-sm`} disabled={!plan.unused.length}
                onClick={() => setPlan(swapItem(plan, d, i, travelers))} aria-label={`Cambiar ${title}`}>
                <Icon name="swap" size={16} />Cambiar
              </button>
              <button type="button" className={`${btnGhost} min-w-11`} disabled={i === 0} onClick={() => setPlan(moveItem(plan, d, i, -1))} aria-label={`Subir ${title}`}>
                <Icon name="up" size={16} />
              </button>
              <button type="button" className={`${btnGhost} min-w-11`} disabled={i === items.length - 1} onClick={() => setPlan(moveItem(plan, d, i, 1))} aria-label={`Bajar ${title}`}>
                <Icon name="down" size={16} />
              </button>
            </div>
          );
        }} />
      {!plan.unused.length && <p className="mt-2 text-sm text-muted">No quedan actividades sin usar en este destino para hacer cambios.</p>}
    </>
  );
}
