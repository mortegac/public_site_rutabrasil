import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import PlannerApp from "@/components/plannerv2/PlannerApp";

export const metadata: Metadata = {
  title: "RutaPlanner 2.0",
  description: "Crea tu itinerario por Brasil gratis, sin tarjeta de crédito.",
  alternates: { canonical: "/plannerv2" },
  robots: { index: false, follow: false },
};

export default function PlannerV2Page() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-[1200px] px-3 pb-8 pt-[120px] sm:px-6">
        <PlannerApp />
      </main>
      <Footer />
    </>
  );
}
