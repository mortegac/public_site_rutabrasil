"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/plannerv3/analytics";
import { money } from "@/lib/plannerv3/itinerary";
import BudgetPanel from "./BudgetPanel";
import Itinerary from "./Itinerary";
import ProModal from "./ProModal";
import SaveShare from "./SaveShare";
import Toast from "./Toast";
import TripForm from "./TripForm";
import { usePlanner } from "./usePlanner";

export default function PlannerV3() {
  const p = usePlanner();
  const [pro, setPro] = useState(false);
  const viewed = useRef(false);

  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    track("planner_view", { source: new URLSearchParams(location.search).get("utm_source") ?? "directo" });
  }, []);

  return (
    <>
      <div className="grid">
        <main>
          <TripForm p={p} />
          <Itinerary p={p} onExport={() => { track("pdf_export_clicked"); setPro(true); }} />
          <SaveShare p={p} />
        </main>
        <BudgetPanel p={p} />
      </div>
      {p.budget && (
        <div className="sticky" aria-hidden="true">
          <span>Total estimado<small>Por persona {money(p.budget.perPerson)}</small></span>
          <span>{money(p.budget.total)}</span>
        </div>
      )}
      <Toast toast={p.toast} onClose={p.closeToast} />
      <ProModal open={pro} onClose={() => setPro(false)} onPro={() => p.notify("Viajero Pro estará disponible pronto.")} />
    </>
  );
}
