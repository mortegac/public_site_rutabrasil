import { useEffect, useRef } from "react";
import type { Rate } from "@/lib/plannerv2/api";
import { track } from "@/lib/plannerv4/payload";
import type { Trip } from "@/lib/plannerv4/types";
import { price } from "./DayList";
import GuideStatus from "./GuideStatus";
import type { Save } from "./useSave";

/** Registra el evento la primera vez que el elemento se ve. */
function useSeen<T extends Element>(event: string) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      track(event);
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [event]);
  return ref;
}

export default function Offer({ trip, rate, s }: { trip: Trip; rate: Rate | null; s: Save }) {
  const offer = useSeen<HTMLElement>("rutapass_offer_viewed");
  const sample = useSeen<HTMLDivElement>("rutapass_sample_viewed");
  const firstDay = (trip.plan.days[0] ?? []).filter((i) => !i.free);

  return (
    <section className="offer" ref={offer} aria-labelledby="pv4-offer-title">
      <div className="eyebrow">RUTAPASS / GUÍA PERSONAL</div>
      <h2 id="pv4-offer-title">Menos búsquedas.<br /><span>Más Brasil.</span></h2>
      <p>Tu itinerario es gratis. Estamos preparando una guía personal de pago para acompañarlo.</p>
      <div className="sample" ref={sample}>
        <b>Muestra real · Día 1 en {trip.destination}</b>
        {firstDay.length ? (
          <ul>
            {firstDay.map((i) => (
              <li key={i.key}>
                {i.name}: {price(i.cost, rate)}{i.cost ? " por persona" : ""}
                {i.zone && <small>{i.zone}</small>}
              </li>
            ))}
          </ul>
        ) : <p>El día 1 queda como tiempo libre: todavía no hay actividades para mostrar.</p>}
      </div>
      <div className="price">US$4,90</div>
      <small>Precio experimental por viaje · Próximamente. Todavía no se vende ni se cobra nada.</small>
      <button type="button" className="btn primary wide" disabled={s.interest === "sending" || s.interest === "done"} onClick={s.wantGuide}>
        Quiero mi guía completa
      </button>
      <GuideStatus s={s} />
    </section>
  );
}
