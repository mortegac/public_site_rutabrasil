import { bridge } from "@/lib/tracking";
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
  const [sharing, setSharing] = useState(false);
  const [shareNote, setShareNote] = useState("");
  const travelers = Number(prefs.adults) + Number(prefs.children);
  const path = tripPath(tripId);

  const absolute = () => `${window.location.origin}${path}`;

  const copyLink = async () => {
    bridge("trip_shared", { channel: "copy" });
    const url = absolute();
    try {
      await navigator.clipboard.writeText(url);
      setShareNote("Enlace copiado. Puede tardar unos segundos en estar disponible.");
    } catch {
      setShareNote(`No pudimos copiar. Copia este enlace: ${url}`);
    }
  };

  const whatsapp = () => {
    bridge("trip_shared", { channel: "whatsapp" });
    const url = `https://wa.me/?text=${encodeURIComponent(`Mira nuestro viaje a ${prefs.destinationName}: ${absolute()}`)}`;
    if (window.open(url, "_blank", "noopener,noreferrer")) setShareNote("Abrimos WhatsApp con el enlace de tu viaje.");
    else setShareNote(`Tu navegador bloqueó la ventana. Abre WhatsApp desde aquí: ${url}`);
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
        <a className={`${btnGhost} inline-flex items-center`} href={path} target="_blank" rel="noopener noreferrer">Ver en línea</a>
        <button type="button" className={btnGhost} onClick={onReset}>Crear otro viaje</button>
      </div>
      <div className="mb-4 rounded-2xl bg-linear-to-r from-gold to-[#fdd96a] p-4 text-brand">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand text-white"><Icon name="share" /></span>
            <div>
              <p className="font-heading text-lg font-extrabold">¡Tu viaje está listo para compartir!</p>
              <p className="text-sm">Envíaselo a tu grupo por WhatsApp o redes y planifiquen juntos.</p>
            </div>
          </div>
          <button type="button" aria-expanded={sharing} aria-controls="share-panel" onClick={() => setSharing((v) => !v)}
            className="min-h-11 shrink-0 cursor-pointer rounded-full bg-brand px-6 font-bold text-white">
            Compartir mi viaje →
          </button>
        </div>
        {sharing && (
          <div id="share-panel" className="mt-4 rounded-xl bg-white p-4">
            <div className="flex flex-wrap gap-2">
              <button type="button" className={btnGhost} onClick={whatsapp}>Enviar por WhatsApp</button>
              <button type="button" className={btnGhost} onClick={copyLink}>Copiar enlace</button>
            </div>
            <p role="status" className="mt-2 text-sm text-muted break-words">{shareNote}</p>
          </div>
        )}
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
