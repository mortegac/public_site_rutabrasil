import type { Rate } from "@/lib/plannerv2/api";
import { priceLabel } from "@/lib/plannerv2/format";
import type { Item, Trip } from "@/lib/plannerv4/types";
import { DownIcon, LockIcon, PinIcon, SwapIcon, TrashIcon, UnlockIcon, UpIcon } from "./icons";
import type { Planner } from "./usePlanner";

export const price = (cost: number | null, rate: Rate | null) =>
  cost === null ? "Precio por confirmar" : priceLabel(cost, rate);

export const mapsUrl = (item: Item, destination: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([item.name, item.zone, destination, "Brasil"].filter(Boolean).join(", "))}`;

export default function DayList({ p, trip, rate }: { p: Planner; trip: Trip; rate: Rate | null }) {
  return (
    <>
      {trip.plan.days.map((items, day) => (
        <div className="day" key={day}>
          <h3>Día {day + 1}</h3>
          {!items.length && <p className="muted">Tiempo libre.</p>}
          <ul>
            {items.map((item, i) => {
              const label = `${item.name}, día ${day + 1}`;
              return (
                <li className="activity" key={item.key}>
                  <div className="what">
                    <b>{item.name}</b>
                    <small>
                      {item.time && `${item.time} · `}
                      {item.free ? "Sin agenda" : `${price(item.cost, rate)}${item.cost ? " por persona" : ""}`}
                      {item.note && ` · ${item.note}`}
                      {item.locked && " · Fijada"}
                    </small>
                    {!item.free && (
                      <a href={mapsUrl(item, trip.destination)} target="_blank" rel="noopener noreferrer">
                        <PinIcon /> Buscar en Maps<span className="sr-only">: {item.name}</span>
                      </a>
                    )}
                  </div>
                  <div className="tools">
                    <button type="button" className="btn small" onClick={() => p.actions.replace(day, i)} aria-label={`Cambiar ${label}`}><SwapIcon /> Cambiar</button>
                    {!item.free && (
                      <>
                        <button type="button" className="btn icon" disabled={i === 0} onClick={() => p.actions.move(day, i, -1)} aria-label={`Subir ${label}`}><UpIcon /></button>
                        <button type="button" className="btn icon" disabled={i === items.length - 1} onClick={() => p.actions.move(day, i, 1)} aria-label={`Bajar ${label}`}><DownIcon /></button>
                        <button type="button" className="btn icon" aria-pressed={item.locked} onClick={() => p.actions.lock(day, i)} aria-label={`Fijar ${label}`}>
                          {item.locked ? <LockIcon /> : <UnlockIcon />}
                        </button>
                        <button type="button" className="btn icon" onClick={() => p.actions.remove(day, i)} aria-label={`Quitar ${label}`}><TrashIcon /></button>
                      </>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </>
  );
}
