import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckIcon } from "@/components/plannerv4/icons";
import PlannerV4 from "@/components/plannerv4/PlannerV4";
import "@/components/plannerv4/pv4.css";
import logo from "@/public/logo.png";

export const metadata: Metadata = {
  title: "RutaPlanner",
  description: "Arma tu itinerario por Brasil, estima tu presupuesto y guárdalo cuando quieras.",
  alternates: { canonical: "/plannerv4" },
  robots: { index: false, follow: false },
};

export default function PlannerV4Page() {
  return (
    <div className="pv4">
      <header className="top">
        <Link href="/" aria-label="rutabrasil.co, ir al inicio">
          <Image src={logo} alt="" width={64} height={32} style={{ width: "auto", height: 32 }} priority />
          <div>ruta<span>brasil.co</span></div>
        </Link>
      </header>
      <main>
        <section className="hero">
          <div className="eyebrow">TU VIAJE. TUS REGLAS.</div>
          <h1>Brasil, a tu ritmo.</h1>
          <p>Descubre qué hacer, organiza tus días y estima tu presupuesto. Tu próximo viaje comienza aquí.</p>
          <ul>
            {["Sin registro inicial", "Itinerario gratis", "A tu medida"].map((t) => <li key={t}><CheckIcon />{t}</li>)}
          </ul>
        </section>
        <PlannerV4 />
      </main>
      <footer>RutaBrasil</footer>
    </div>
  );
}
