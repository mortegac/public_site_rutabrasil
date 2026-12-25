import Image from "next/image";
import Link from "@/components/ui/LocaleLink";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";
import { REGIONS } from "@/lib/destinations";

export default function Regions() {
  return (
    <section
      id="regiones"
      className="bg-brand text-white py-20"
      aria-labelledby="regiones-title"
    >
      <div className="max-w-[1440px] mx-auto px-[5%]">
        {/* Header */}
        <Eyebrow onDark>DESCUBRE BRASIL · 5 REGIONES</Eyebrow>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <Heading as="h2" id="regiones-title" onDark>
            Brasil sin filtro. Un país,{" "}
            <em className="text-gold not-italic">cinco mundos</em> por descubrir.
          </Heading>
          <p className="text-brand-light text-sm max-w-[380px]">
            Elige tu próxima ruta y encuentra experiencias que van más allá de
            lo típico.
          </p>
        </div>

        {/* Region cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {REGIONS.map((r) => (
            <article
              key={r.id}
              className="relative rounded-[12px] overflow-hidden group cursor-pointer min-h-[280px]"
            >
              <Image
                src={r.image}
                alt={`${r.label} — ${r.tagline}`}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
              />
              {/* Overlay */}
              <div
                className="absolute inset-0 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(to top, ${r.color}ee 0%, ${r.color}44 60%, transparent 100%)`,
                }}
                aria-hidden="true"
              />
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="text-gold text-[10px] font-bold tracking-widest">
                  {r.num} / 05
                </span>
                <h3 className="font-heading font-extrabold text-white text-xl leading-tight mt-1">
                  {r.label}
                </h3>
                <p className="text-white/75 text-sm mt-1">{r.tagline}</p>
                <Link
                  href={`#destinos`}
                  className="inline-block mt-3 text-gold text-xs font-bold hover:underline"
                >
                  Explorar región →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Footer bar — separator + text left, link right */}
        <div className="flex items-center justify-between gap-4 mt-10 pt-6 border-t border-white/20 text-sm">
          <p className="text-brand-light/80 m-0">
            De la costa atlántica al corazón de la Amazonia.
          </p>
          <Link
            href="#destinos"
            className="text-gold font-bold hover:underline whitespace-nowrap"
          >
            Ver todos los destinos →
          </Link>
        </div>
      </div>
    </section>
  );
}
