"use client";

import { useState } from "react";
import Image from "next/image";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";
import Badge from "@/components/ui/Badge";
import { ALL_DESTINATIONS, type Style } from "@/lib/destinations";

const FILTERS: { label: string; value: Style | "all" }[] = [
  { label: "Todos", value: "all" },
  { label: "🏖 Playas", value: "playa" },
  { label: "🌿 Naturaleza", value: "naturaleza" },
  { label: "🏛 Cultura", value: "cultura" },
  { label: "🧗 Aventura", value: "aventura" },
  { label: "🎉 Fiesta", value: "fiesta" },
  { label: "❤️ Romántico", value: "romantico" },
];

export default function DestinationsGrid() {
  const [active, setActive] = useState<Style | "all">("all");

  const filtered =
    active === "all"
      ? ALL_DESTINATIONS
      : ALL_DESTINATIONS.filter((d) => d.styles.includes(active as Style));

  return (
    <section
      id="destinos"
      className="bg-sand py-20"
      aria-labelledby="destinos-title"
    >
      <div className="max-w-[1440px] mx-auto px-[5%]">
        {/* Header */}
        <Eyebrow>Dónde ir</Eyebrow>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <Heading as="h2" id="destinos-title">
            Tu próximo destino <em className="text-teal not-italic">está aquí.</em>
          </Heading>
          <p className="text-muted text-sm max-w-[380px]">
            Explora {ALL_DESTINATIONS.length} guías por región y estilo de viaje.
          </p>
        </div>

        {/* Filter chips */}
        <div
          id="chips"
          className="flex flex-wrap gap-2 mb-10"
          role="group"
          aria-label="Filtrar destinos por estilo"
        >
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setActive(f.value)}
              className={[
                "text-sm px-4 py-2 rounded-full border font-semibold transition-all",
                active === f.value
                  ? "bg-brand text-white border-brand"
                  : "bg-white text-ink border-[#c8d4c0] hover:border-brand",
              ].join(" ")}
              aria-pressed={active === f.value}
            >
              {f.label}
            </button>
          ))}
          {active !== "all" && (
            <button
              onClick={() => setActive("all")}
              className="text-sm px-4 py-2 text-muted hover:text-ink underline"
            >
              Limpiar filtros
            </button>
          )}
        </div>

        {/* Results grid */}
        <div
          id="results"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          aria-live="polite"
          aria-atomic="true"
        >
          {filtered.map((dest) => (
            <article
              key={dest.slug + dest.name}
              className="bg-white rounded-[12px] overflow-hidden border border-[#e2e6df] hover:shadow-lg transition-shadow group"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={dest.image}
                  alt={`${dest.name} — ${dest.tagline}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="p-4">
                <p className="text-teal text-[10px] font-bold tracking-widest uppercase mb-1">
                  {dest.macro} · {dest.state}
                </p>
                <h3 className="font-heading font-bold text-[17px] text-ink leading-tight mb-1">
                  {dest.name}
                </h3>
                <p className="text-muted text-sm leading-snug mb-3 line-clamp-2">
                  {dest.tagline}
                </p>
                <div className="flex gap-2 flex-wrap">
                  <Badge variant="price">{dest.price}</Badge>
                  <Badge variant="days">{dest.days} días</Badge>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-muted py-12">
            No hay destinos para ese filtro.{" "}
            <button
              onClick={() => setActive("all")}
              className="text-teal font-bold underline"
            >
              Ver todos
            </button>
          </p>
        )}
      </div>
    </section>
  );
}
