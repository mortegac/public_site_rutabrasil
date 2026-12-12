import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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
      <header className="border-b border-brand/10 bg-white">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-3 py-2 sm:px-6">
          <Link href="/" className="inline-flex min-h-11 items-center">
            <Image src="/logo.png" alt="RutaBrasil, ir al inicio" width={96} height={64} className="h-14 w-auto object-contain" priority />
          </Link>
          <p className="font-heading font-bold text-brand">RutaPlanner 2.0</p>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[1200px] px-3 py-4 sm:px-6 sm:py-8">
        <PlannerApp />
      </main>
    </>
  );
}
