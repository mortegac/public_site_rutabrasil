import { useState, type KeyboardEvent } from "react";
import type { Rate } from "@/lib/plannerv2/api";
import { tripPath } from "@/lib/plannerv2/format";
import type { Plan } from "@/lib/plannerv2/itinerary";
import type { Prefs } from "@/lib/plannerv2/types";
import ItineraryTab from "./ItineraryTab";
import { BudgetTab, ChecklistTab, MapTab } from "./InfoTabs";
import RutaPass from "./RutaPass";
import type { Loaded } from "./useLoad";
import { Icon, btnGhost, btnPrimary } from "./ui";

const TABS = ["Itinerario", "Mapa", "Presupuesto", "Checklist"] as const;

export default function TripResult({ tripId, prefs, initialPlan, rate, notify, onReset }: {
  tripId: string; prefs: Prefs; initialPlan: Plan; rate: Loaded<Rate | null>; notify: (m: string) => void; onReset: () => void;
}) {
  const [plan, setPlan] = useState(initialPlan);
  const [tab, setTab] = useState<(typeof TABS)[number]>("Itinerario");
  const travelers = Number(prefs.adults) + Number(prefs.children);
  const path = tripPath(tripId);

  const share = async () => {
    const url = `${window.location.origin}${path}`;
    try {
      await navigator.clipboard.writeText(url);
      notify("Enlace copiado. Puede tardar unos segundos en estar disponible.");
    } catch {
      notify(`No pudimos copiar. Copia este enlace: ${url}`);
    }
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    const next = TABS[(TABS.indexOf(tab) + delta + TABS.length) % TABS.length]!;
    setTab(next);
    document.getElementById(`tab-${next}`)?.focus();
  };

  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-widest text-teal">Tu viaje está listo</p>
      <h2 tabIndex={-1} id="step-title" className="mb-1! text-3xl! font-extrabold text-brand break-words">{prefs.destinationName}</h2>
      <p className="mb-4 text-muted">
        {prefs.days} días · {travelers} {travelers === 1 ? "viajero" : "viajeros"} · Ritmo {prefs.pace === "No sé" ? "equilibrado" : prefs.pace.toLowerCase()}
      </p>
      <div className="mb-4 flex flex-wrap gap-2">
        <button type="button" className={`${btnPrimary} inline-flex items-center gap-2`} onClick={share}><Icon name="share" />Compartir</button>
        <a className={`${btnGhost} inline-flex items-center`} href={path} target="_blank" rel="noopener noreferrer">Ver en línea</a>
        <button type="button" className={btnGhost} onClick={onReset}>Crear otro viaje</button>
      </div>
      <div role="tablist" aria-label="Secciones del viaje" onKeyDown={onKey} className="mb-4 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button key={t} type="button" role="tab" id={`tab-${t}`} aria-selected={tab === t} aria-controls="tabpanel" tabIndex={tab === t ? 0 : -1}
            onClick={() => setTab(t)}
            className={`min-h-11 cursor-pointer rounded-full border px-4 font-semibold ${tab === t ? "border-brand bg-brand text-white" : "border-brand/20 bg-white text-brand"}`}>
            {t}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="tabpanel" aria-labelledby={`tab-${tab}`}>
        {tab === "Itinerario" && <ItineraryTab plan={plan} setPlan={setPlan} travelers={travelers} rate={rate.data ?? null} dated={!!prefs.startDate} />}
        {tab === "Mapa" && <MapTab plan={plan} destination={prefs.destinationName} />}
        {tab === "Presupuesto" && <BudgetTab plan={plan} travelers={travelers} rate={rate} origin={prefs.origin} />}
        {/* Siempre montado para conservar las casillas marcadas. */}
        <div hidden={tab !== "Checklist"}><ChecklistTab origin={prefs.origin} /></div>
      </div>
      <RutaPass tripId={tripId} />
    </div>
  );
}
