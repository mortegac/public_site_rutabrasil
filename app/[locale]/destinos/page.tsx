import { fetchDestinationList } from "@/lib/destinationCatalog";
import { FEATURED_DESTINATIONS } from "@/lib/destinations";
import DestinationBrowser from "@/components/sections/DestinationBrowser";
import Link from "@/components/ui/LocaleLink";
import { pageMetadata, primaryCta } from "@/components/partners/ui";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

export const metadata = pageMetadata(
  "/destinos",
  "Destinos en Brasil por región: guías, precios y qué hacer",
  "Todos los destinos de Brasil por región (Norte, Nordeste, Centro-Oeste, Sudeste y Sur) con días ideales, nivel de precios y guía completa."
);


export default async function DestinosPage() {
  const all = await fetchDestinationList();
  const featured = FEATURED_DESTINATIONS.map((f) => all.find((d) => d.slug === f.slug) ?? f);

  return (
    <>
      <Navbar />
    <main className="mx-auto w-full max-w-[1440px] px-[5%] pb-20 pt-[150px] font-body text-ink">
      <h1 className="mb-2 font-heading font-extrabold text-brand !text-[clamp(32px,4vw,52px)]">Destinos en Brasil</h1>
      <p className="mb-10 max-w-[620px] text-muted">
        {all.length} destinos organizados por región, con días ideales y nivel de presupuesto orientativos.
      </p>

      <DestinationBrowser
        featured={featured}
        all={all}
        cta={
        <section className="mb-14 rounded-[20px] bg-brand px-6 py-10 text-white sm:px-12" aria-labelledby="cta-planner">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-[640px]">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[2px] text-gold">RutaPlanner · Gratis</p>
                <h2 id="cta-planner" className="font-heading font-extrabold !text-white !text-[clamp(24px,3vw,34px)]">Planifica tu próximo viaje a Brasil</h2>
                <p className="mt-2 text-brand-light">Arma tu itinerario día por día, con actividades y presupuesto estimado, usando nuestra herramienta de planificación completamente gratis.</p>
              </div>
              <Link href="/plannerv2" className={`${primaryCta} shrink-0 text-center`}>Planificar mi viaje gratis →</Link>
            </div>
          </section>
        }
      />
    </main>
      <Footer />
    </>
  );
}
