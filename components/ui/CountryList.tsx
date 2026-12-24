"use client";

import { useState } from "react";
import { COUNTRIES, countryEmoji, countryName } from "@/lib/countries";

// Buscador + lista de países. Es el mismo que se abre desde la bandera del header.
export default function CountryList({ country, lang = "es", onSelect, countries = COUNTRIES }: { country: string; lang?: string; onSelect: (iso: string) => void; countries?: string[] }) {
  const [search, setSearch] = useState("");
  const shown = countries.filter((c) => countryName(c, lang).toLowerCase().includes(search.toLowerCase()));
  return (
    <>
      {countries.length > 8 && (
      <input
        type="search"
        placeholder="Buscar país…"
        aria-label="Buscar país"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border border-[#c8d4c0] rounded-xl px-3 py-2 text-sm mb-2 focus:outline-none focus:ring-2 focus:ring-teal bg-white"
        autoFocus
      />
      )}
      <div className="max-h-[220px] overflow-y-auto space-y-0.5">
        {shown.map((c) => (
          <button
            type="button"
            key={c}
            onClick={() => onSelect(c)}
            className="w-full text-left px-3 py-2 rounded-xl flex items-center gap-3 hover:bg-[#eaf3ec] transition-colors text-sm text-ink"
            aria-current={c === country ? "true" : undefined}
          >
            <span>{countryEmoji(c)}</span>
            <span>{countryName(c, lang)}</span>
            {c === country && <span className="ml-auto text-teal font-bold">✓</span>}
          </button>
        ))}
      </div>
    </>
  );
}
