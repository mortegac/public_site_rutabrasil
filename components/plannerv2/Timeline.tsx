import { useState, type ReactNode } from "react";
import type { Rate } from "@/lib/plannerv2/api";
import { brl, local, longDate } from "@/lib/plannerv2/format";
import { TIPO_LABEL, type PlanDay, type PlanItem } from "@/lib/plannerv2/itinerary";

function Price({ item, rate }: { item: PlanItem; rate: Rate | null }) {
  const place = item.isPlace ? "" : item.placeName;
  if (item.cost === 0) {
    return (
      <p className="m-0 text-sm text-muted">
        <span className="rounded-xl border border-[#b9e0cb] bg-[#faf1f1] px-2 py-px text-[10.5px] font-medium tracking-wider text-[#8f4f4f]">GRATIS</span>
        {place && ` · ${place}`}
      </p>
    );
  }
  const converted = item.cost === null ? "" : local(item.cost, rate);
  return (
    <>
      <p className="m-0 text-sm text-muted">{[item.cost === null ? "Precio no disponible" : brl(item.cost), place].filter(Boolean).join(" · ")}</p>
      {converted && <p className="m-0 text-sm text-muted">{converted}</p>}
    </>
  );
}

/** Línea de tiempo por día, con el mismo diseño que /planner. */
export default function Timeline({ days, rate, dated, actions, onReorder }: {
  days: PlanDay[]; rate: Rate | null; dated: boolean;
  actions?: (day: number, index: number) => ReactNode;
  onReorder?: (day: number, from: number, to: number) => void;
}) {
  const [drag, setDrag] = useState<{ day: number; index: number } | null>(null);
  return (
    <ol className="mt-3">
      {days.map((day, d) => (
        <li key={day.dia} className="relative flex gap-3 pb-4 before:absolute before:bottom-0 before:left-[15px] before:top-9 before:w-0.5 before:bg-[#c6ddce] last:before:hidden">
          <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-brand font-heading text-sm font-bold text-white">{day.dia}</span>
          <div className="min-w-0 flex-1">
            <p className="m-0 text-xs font-bold uppercase tracking-widest text-teal">
              Día {day.dia}{dated ? ` · ${longDate(day.date)}` : ""}
            </p>
            <h3 className="m-0! text-lg! font-bold break-words">{day.tema}</h3>
            {!day.items.length && <p className="text-sm text-muted">Sin actividades: disfruta sin prisas.</p>}
            <ul>
              {day.items.map((item, i) => (
                <li key={item.key} draggable={!!onReorder}
                  onDragStart={(e) => { e.dataTransfer.setData("text/plain", item.key); setDrag({ day: d, index: i }); }}
                  onDragOver={(e) => { if (drag?.day === d) e.preventDefault(); }}
                  onDrop={(e) => { e.preventDefault(); if (drag?.day === d) onReorder?.(d, drag.index, i); }}
                  onDragEnd={() => setDrag(null)}
                  className={`flex gap-3 border-b border-brand/10 py-4 ${drag?.day === d && drag.index === i ? "opacity-40" : ""}`}>
                  {onReorder && (
                    // ponytail: arrastre HTML5, solo con ratón; en táctil se reordena con las flechas.
                    <svg viewBox="0 0 10 16" width="10" height="16" fill="currentColor" aria-hidden="true" className="shrink-0 cursor-grab self-center text-muted pointer-coarse:hidden">
                      <path d="M2 2h2v2H2zM6 2h2v2H6zM2 7h2v2H2zM6 7h2v2H6zM2 12h2v2H2zM6 12h2v2H6z" />
                    </svg>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="m-0 text-xs font-bold text-teal">{TIPO_LABEL[item.tipo] ?? item.tipo}</p>
                    <p className="my-1 font-bold text-ink break-words">{item.title}</p>
                    <Price item={item} rate={rate} />
                    {actions?.(d, i)}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
