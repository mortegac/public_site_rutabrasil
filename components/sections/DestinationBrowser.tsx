"use client";

import { useMemo, useState, type ReactNode } from "react";
import DestinationCard from "@/components/ui/DestinationCard";
import type { DestinationInfo } from "@/lib/destinationCatalog";

const ZONES = ["Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"] as const;
const GRID_FEATURED = "grid grid-cols-1 gap-6 sm:grid-cols-2";
const GRID = "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3";
const H2 = "mb-5 font-heading text-2xl font-extrabold text-brand";

// Sin tildes ni mayúsculas: "belem" encuentra "Belém".
const norm = (t: string) => t.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export default function DestinationBrowser({ featured, all, cta }: { featured: DestinationInfo[]; all: DestinationInfo[]; cta: ReactNode }) {
  const [query, setQuery] = useState("");
  const q = norm(query.trim());

  const results = useMemo(
    () => (q ? all.filter((d) => norm(`${d.name} ${d.state} ${d.macro}`).includes(q)).sort((a, b) => a.name.localeCompare(b.name, "es")) : []),
    [all, q],
  );

  return (
    <>
      <div role="search" className="mb-10 max-w-[560px]">
        <label htmlFor="buscar-destino" className="mb-1 block text-sm font-bold text-ink">Buscar destino</label>
        <div className="relative">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
          </svg>
          <input
            id="buscar-destino"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ciudad, estado o región (por ejemplo: Bahía, Sur)"
            autoComplete="off"
            className="w-full rounded-full border border-[#8a9c91] bg-white py-3 pl-11 pr-4 text-[15px] text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-teal"
          />
        </div>
        <p aria-live="polite" className="mt-2 text-sm text-muted">
          {q ? `${results.length} ${results.length === 1 ? "destino encontrado" : "destinos encontrados"}` : `${all.length} destinos disponibles`}
        </p>
      </div>

      {q ? (
        results.length ? (
          <div className={`mb-14 ${GRID}`}>{results.map((d) => <DestinationCard key={d.slug} dest={d} />)}</div>
        ) : (
          <p className="mb-14 rounded-xl border border-sand-dark bg-white p-6 text-muted">
            No encontramos destinos para «{query.trim()}». Prueba con otro nombre, un estado (por ejemplo, Bahía) o una región (Norte, Nordeste, Centro-Oeste, Sudeste o Sul).{" "}
            <button type="button" onClick={() => setQuery("")} className="cursor-pointer font-bold text-brand underline">Ver todos</button>
          </p>
        )
      ) : (
        <>
          <section className="mb-14" aria-labelledby="destacados">
            <h2 id="destacados" className={H2}>Destinos destacados</h2>
            <div className={GRID_FEATURED}>{featured.map((d) => <DestinationCard key={d.slug} dest={d} featured />)}</div>
          </section>
          {cta}
          {ZONES.map((zone) => {
            const items = all.filter((d) => d.macro === zone).sort((a, b) => a.name.localeCompare(b.name, "es"));
            return items.length ? (
              <section key={zone} className="mb-14" aria-labelledby={`zona-${zone}`}>
                <h2 id={`zona-${zone}`} className={H2}>
                  {zone} <span className="text-base font-semibold text-muted">({items.length})</span>
                </h2>
                <div className={GRID}>{items.map((d) => <DestinationCard key={d.slug} dest={d} />)}</div>
              </section>
            ) : null;
          })}
        </>
      )}
      {q && cta}
    </>
  );
}
