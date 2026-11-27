import Image from "next/image";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";
import Badge from "@/components/ui/Badge";
import { ROUTES } from "@/lib/destinations";

export default function Routes() {
  return (
    <section
      id="rutas"
      className="max-w-[1440px] mx-auto px-[5%] py-20"
      aria-labelledby="rutas-title"
    >
      <Eyebrow>Itinerarios sugeridos</Eyebrow>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
        <Heading as="h2" id="rutas-title">
          Menos improvisación.{" "}
          <em className="text-teal not-italic">Más Brasil.</em>
        </Heading>
        <p className="text-muted text-sm max-w-[380px]">
          Itinerarios probados para distintos perfiles de tiempo y presupuesto.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ROUTES.map((r) => (
          <article
            key={r.slug}
            className="bg-white rounded-[12px] overflow-hidden border border-[#e2e6df] hover:shadow-xl transition-shadow group"
          >
            {/* Image */}
            <div className="relative h-52 overflow-hidden">
              <Image
                src={r.image}
                alt={r.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <span className="absolute top-3 left-3 bg-gold text-brand text-[11px] font-bold px-3 py-1 rounded-full">
                {r.badge}
              </span>
            </div>

            {/* Body */}
            <div className="p-5">
              <p className="text-teal text-[11px] font-bold uppercase tracking-widest mb-1">
                ⏱ {r.days} días · {r.region}
              </p>
              <h3 className="font-heading font-bold text-[18px] text-ink leading-snug mb-2">
                {r.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed mb-3">{r.desc}</p>

              {/* Expandable detail */}
              <details className="text-sm">
                <summary className="text-teal font-bold cursor-pointer hover:text-brand transition-colors mb-2">
                  Ver propuesta de ruta
                </summary>
                <p className="text-muted leading-relaxed mt-2 pl-2 border-l-2 border-gold">
                  {r.detail}
                </p>
                <p className="text-muted text-xs mt-2 italic">
                  Ajusta traslados y disponibilidad antes de reservar.
                </p>
              </details>

              {/* Style tags */}
              <div className="flex gap-2 flex-wrap mt-4">
                {r.styles.map((s) => (
                  <Badge key={s} variant="tag">{s}</Badge>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
