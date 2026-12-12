import { dayCost, groupCost, money } from "@/lib/plannerv3/itinerary";
import type { Item } from "@/lib/plannerv3/types";
import ActivityForm from "./ActivityForm";
import type { Planner } from "./usePlanner";

export default function DayCard({ p, items, day }: { p: Planner; items: Item[]; day: number }) {
  const cost = dayCost(items, p.settings);
  const unknown = items.some((i) => i.cost === null);
  return (
    <article className="day">
      <div className="dh">
        <span className="dn" aria-hidden="true">{day + 1}</span>
        <div><small>DÍA {day + 1}</small><h3>{items[0]?.name}</h3></div>
        <span className="dc">{cost ? money(cost) : unknown ? "Precio por confirmar" : "Sin costo extra"}</span>
        <button type="button" className="addbtn" aria-label={`Agregar actividad al día ${day + 1}`} onClick={() => p.openEditor(day)}>+ Actividad</button>
      </div>
      <ul>
        {items.map((item, i) => (
          <li key={item.id} className="it">
            <time>{item.time}</time>
            <div className={item.fill ? "fill" : undefined}>
              <div className="t">
                {item.mine ? <span className="badge mine">AÑADIDA</span> : item.cost === 0 && !item.fill && <span className="badge">GRATIS</span>}
                {item.name}
              </div>
              {item.note && <p className="d">{item.note}</p>}
            </div>
            <div className="side">
              <div className="cost">
                {item.cost === null ? <small>Precio por confirmar</small> : item.cost > 0 && (
                  <>{money(groupCost(item.cost, p.settings) ?? 0)}<small>{money(item.cost)} por persona</small></>
                )}
              </div>
              <div className="acts">
                <button type="button" aria-label={`Editar: ${item.name}`} onClick={() => p.openEditor(day, item)}>✎</button>
                <button type="button" aria-label={`Subir: ${item.name}`} disabled={i === 0} onClick={() => p.move(day, i, -1)}>↑</button>
                <button type="button" aria-label={`Bajar: ${item.name}`} disabled={i === items.length - 1} onClick={() => p.move(day, i, 1)}>↓</button>
                <button type="button" aria-label={`Quitar: ${item.name}`} onClick={() => p.remove(day, i)}>✕</button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {p.editor?.day === day && <ActivityForm key={p.editor.id ?? "new"} p={p} editor={p.editor} />}
    </article>
  );
}
