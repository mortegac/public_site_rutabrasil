"use client";

import { useEffect } from "react";
import LoadError from "./LoadError";
import Result from "./Result";
import TripForm from "./TripForm";
import { usePlanner } from "./usePlanner";

export default function PlannerV4() {
  const p = usePlanner();
  const hasTrip = !!p.trip;

  // Al aparecer el primer resultado, llévalo a la vista y al foco.
  useEffect(() => {
    if (!hasTrip) return;
    const title = document.getElementById("pv4-result-title");
    title?.focus({ preventScroll: true });
    title?.scrollIntoView({ block: "start" });
  }, [hasTrip]);

  return (
    <div className="layout">
      <aside>
        <TripForm p={p} />
        <div className="panel">
          <b>Planifica con confianza</b>
          <p className="muted">Actividades y precios salen de nuestro catálogo. Si no conocemos un precio, lo decimos; confirma precios y horarios antes de viajar.</p>
        </div>
      </aside>
      <section aria-label="Tu itinerario">
        <p className="status" role="status">{p.generation === "loading" ? "Buscando actividades…" : p.notice}</p>
        {p.generation === "loading" && <button type="button" className="btn" onClick={p.cancel}>Cancelar</button>}
        {p.generation === "error" && (
          <LoadError message="No pudimos cargar las actividades. Tus preferencias siguen aquí." onRetry={() => void p.submit()} />
        )}
        {p.trip ? <Result p={p} trip={p.trip} /> : (
          <div className="panel">
            <div className="eyebrow">02 / TU ITINERARIO</div>
            <h2>Tu viaje empieza a tomar forma</h2>
            <p>Elige tus preferencias y descubre una propuesta de actividades. Podrás cambiarla sin perder tu trabajo.</p>
            <div className="stats">
              <div className="stat"><b>01</b>Personaliza</div>
              <div className="stat"><b>02</b>Explora</div>
              <div className="stat"><b>03</b>Guarda</div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
