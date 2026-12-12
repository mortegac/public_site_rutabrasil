import { money } from "@/lib/plannerv3/itinerary";
import { PACES } from "@/lib/plannerv3/types";
import { budget } from "@/lib/plannerv4/itinerary";
import { track } from "@/lib/plannerv4/payload";
import type { Trip } from "@/lib/plannerv4/types";
import Budget from "./Budget";
import DayList from "./DayList";
import { UndoIcon } from "./icons";
import Offer from "./Offer";
import SaveDialog from "./SaveDialog";
import type { Planner } from "./usePlanner";
import { useSave } from "./useSave";
import { useShare } from "./useShare";

export default function Result({ p, trip }: { p: Planner; trip: Trip }) {
  const fx = p.prefs.currency === "BRL" ? null : p.fx.data ?? null;
  const s = useSave(trip, p.rate, fx);
  const share = useShare(s.shared, trip.destination, s.current ? s.saved?.tripId : undefined);
  const { days, adults, kids, group, pace, transport } = trip.prefs;
  const items = trip.plan.days.flat().filter((i) => !i.free);

  return (
    <>
      <div className="panel">
        <div className="eyebrow">02 / MI VIAJE BRASIL</div>
        <h2 id="pv4-result-title" tabIndex={-1}>{trip.destination}</h2>
        <p className="muted">{days} {days === 1 ? "día" : "días"} · {group} · {adults} adultos / {kids} niños · {PACES[pace].name} · {transport}</p>
        {p.stale && <p className="notice">Cambiaste tus preferencias. Pulsa «Crear mi viaje gratis» para actualizar este itinerario.</p>}
        {!trip.catalog.length && <p className="notice">Todavía no tenemos actividades publicadas para este destino, así que no inventamos ninguna.</p>}
        <div className="stats">
          <div className="stat"><b>{days}</b>{days === 1 ? "Día" : "Días"}</div>
          <div className="stat"><b>{items.length}</b>Actividades</div>
          <div className="stat"><b>{p.rate ? money(budget(trip.plan, adults + kids, p.rate).total) : "…"}</b>Total estimado</div>
        </div>
        <div className="row">
          <button type="button" className="btn primary" disabled={!p.rate} onClick={s.start}>Recibir por email</button>
          <button type="button" className="btn" disabled={!p.rate} onClick={() => { track("trip_shared", { channel: "copy" }); void share.copy(); }}>Copiar enlace</button>
          <button type="button" className="btn" disabled={!p.rate} onClick={() => { track("trip_shared", { channel: "whatsapp" }); void share.whatsapp(); }}>Compartir por WhatsApp</button>
          <button type="button" className="btn" disabled={!p.canUndo} onClick={p.undo}><UndoIcon /> Deshacer cambio</button>
        </div>
        <p className="help">Quien tenga el enlace puede ver el itinerario; no incluye tus datos personales.</p>
        <p aria-live="polite">
          {share.message.text}
          {share.message.link && <> <a className="break" href={share.message.link} target="_blank" rel="noopener noreferrer">{share.message.link}</a></>}
        </p>
        <DayList p={p} trip={trip} rate={fx} />
        <Budget p={p} trip={trip} />
      </div>
      <Offer trip={trip} rate={fx} s={s} />
      <SaveDialog s={s} />
    </>
  );
}
