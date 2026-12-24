import type { Metadata } from "next";
import Link from "next/link";
import PlannerV3 from "@/components/plannerv3/PlannerV3";
import "@/components/plannerv3/pv3.css";

export const metadata: Metadata = {
  title: "RutaPlanner",
  description: "Arma tu itinerario por Brasil y mira el presupuesto al instante, sin registrarte.",
  alternates: { canonical: "/plannerv3" },
  robots: { index: false, follow: false },
};

export default function PlannerV3Page() {
  return (
    <div className="pv3">
      <header className="top">
        <div className="in"><Link href="/" className="logo" aria-label="rutabrasil.co, ir al inicio">ruta<b>brasil</b>.co</Link></div>
      </header>
      <section className="hero">
        <h1>Tu viaje a Brasil, <span>listo en un minuto</span></h1>
        <p>Elige destino, días y con quién viajas. El itinerario aparece al instante y se ajusta mientras cambias cosas. Guardar tu viaje es el último paso y es opcional.</p>
      </section>
      <PlannerV3 />
    </div>
  );
}
