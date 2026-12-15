import { fetchDestinationList } from "@/lib/destinationCatalog";
import { FEATURED_DESTINATIONS } from "@/lib/destinations";
import DestinationCard from "@/components/ui/DestinationCard";
import { pageMetadata } from "@/components/partners/ui";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

export const metadata = pageMetadata(
  "/destinos",
  "Destinos en Brasil por región: guías, precios y qué hacer",
  "Todos los destinos de Brasil por región (Norte, Nordeste, Centro-Oeste, Sudeste y Sur) con días ideales, nivel de precios y guía completa."
);

const ZONES = ["Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"] as const;
const GRID_FEATURED = "grid grid-cols-1 gap-6 sm:grid-cols-2";
const GRID = "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3";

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

      <section className="mb-14" aria-labelledby="destacados">
        <h2 id="destacados" className="mb-5 font-heading text-2xl font-extrabold text-brand">Destinos destacados</h2>
        <div className={GRID_FEATURED}>
          {featured.map((d) => <DestinationCard key={d.slug} dest={d} featured />)}
        </div>
      </section>

      {ZONES.map((zone) => {
        const items = all.filter((d) => d.macro === zone).sort((a, b) => a.name.localeCompare(b.name, "es"));
        return items.length ? (
          <section key={zone} className="mb-14" aria-labelledby={`zona-${zone}`}>
            <h2 id={`zona-${zone}`} className="mb-5 font-heading text-2xl font-extrabold text-brand">
              {zone} <span className="text-base font-semibold text-muted">({items.length})</span>
            </h2>
            <div className={GRID}>
              {items.map((d) => <DestinationCard key={d.slug} dest={d} />)}
            </div>
          </section>
        ) : null;
      })}
    </main>
      <Footer />
    </>
  );
}
