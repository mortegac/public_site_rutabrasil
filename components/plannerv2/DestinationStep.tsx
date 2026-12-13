import Image from "next/image";
import { useState } from "react";
import type { DestinationSummary } from "@/lib/plannerv2/api";
import type { StepProps } from "./stepProps";
import type { Loaded } from "./useLoad";
import { Choice, ChoiceGroup, ErrorText, Icon, LoadState, inputClass } from "./ui";

// Estilos que el catálogo declara por destino (Destination.estilosJson).
const STYLES: Record<string, string> = {
  PLAYA: "Playas", NATURALEZA: "Naturaleza", CULTURA: "Cultura", AVENTURA: "Aventura", RELAX: "Relax", CIUDAD: "Ciudad", FIESTA: "Fiesta",
};
// Destacados (orden editorial): se muestran como card con foto; el resto, alfabético (así llegan de la API).
const FEATURED: Record<string, { tagline: string; image: string; credit?: { author: string; source: string } }> = {
  "rio-de-janeiro": { tagline: "Cultura, playas y ciudad", image: "/destinations/cards/rio-de-janeiro.jpg" },
  florianopolis: { tagline: "Naturaleza y vida costera", image: "/destinations/cards/florianopolis.jpg" },
  buzios: { tagline: "Playas y noches animadas", image: "/destinations/buzios.jpg" },
  "arraial-do-cabo": { tagline: "Aguas turquesas y paseos en barco", image: "/destinations/cards/arraial-do-cabo.jpg",
    credit: { author: "Adriane Rado", source: "https://commons.wikimedia.org/wiki/File:Arraial_do_Cabo-RJ_Trilha_da_Praia_do_Forno.jpg" } },
  "foz-do-iguacu": { tagline: "Aventura y naturaleza", image: "/destinations/cards/foz-do-iguacu.jpg" },
  "ilha-grande": { tagline: "Isla, selva y playas", image: "/destinations/ilha-grande.jpg" },
  salvador: { tagline: "Historia y cultura afrobrasileña", image: "/destinations/salvador.jpg" },
  maragogi: { tagline: "Relax y aguas cristalinas", image: "/destinations/cards/maragogi.jpg" },
};
const TOP = Object.keys(FEATURED);
const rank = (d: DestinationSummary) => (TOP.indexOf(d.slug) + 1) || TOP.length + 1;

const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export default function DestinationStep({ prefs, update, errors, destinations }: StepProps & { destinations: Loaded<DestinationSummary[]> }) {
  const [query, setQuery] = useState("");
  const [unsure, setUnsure] = useState(false);
  const [wanted, setWanted] = useState<string[]>([]);
  if (!destinations.data) return <LoadState {...destinations} label="los destinos" />;
  const all = [...destinations.data].sort((a, b) => rank(a) - rank(b));

  const score = (d: DestinationSummary) => wanted.filter((w) => d.estilos.includes(w)).length;
  const shown = unsure
    ? wanted.length ? all.filter((d) => score(d) > 0).sort((a, b) => score(b) - score(a)).slice(0, 6) : []
    : all.filter((d) => plain(`${d.nombre} ${d.estado ?? ""}`).includes(plain(query)));

  return (
    <>
      <div className="mb-4 grid grid-cols-2 gap-2">
        <Choice title="Buscar destino" selected={!unsure} onClick={() => setUnsure(false)} />
        <Choice title="No sé todavía" hint="Sugerencias por interés" selected={unsure} onClick={() => setUnsure(true)} />
      </div>

      {unsure ? (
        <ChoiceGroup legend="¿Qué te gustaría encontrar?" columns="grid-cols-2 sm:grid-cols-4">
          {Object.entries(STYLES).map(([key, label]) => (
            <Choice key={key} title={label} selected={wanted.includes(key)}
              onClick={() => setWanted(wanted.includes(key) ? wanted.filter((w) => w !== key) : [...wanted, key])} />
          ))}
        </ChoiceGroup>
      ) : (
        <div className="mb-4">
          <label htmlFor="dest-search" className="mb-1 block font-bold text-ink">Buscar por nombre o estado</label>
          <input id="dest-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} className={inputClass} placeholder="Ej.: Maragogi, Bahia" />
        </div>
      )}

      {prefs.destinationName && <p className="mb-2 text-sm font-bold text-brand">Elegido: {prefs.destinationName}</p>}
      <p role="status" className="sr-only">{shown.length} destinos visibles</p>
      <div className="grid max-h-[36rem] gap-2 overflow-y-auto p-1 sm:grid-cols-2">
        {shown.map((d) => {
          const featured = FEATURED[d.slug];
          const selected = prefs.destinationId === d.id;
          const select = () => update({ destinationId: d.id, destinationName: d.nombre });
          if (!featured) {
            return (
              <Choice key={d.id} title={d.nombre} selected={selected} onClick={select}
                hint={[d.estado, d.estilos.map((s) => STYLES[s] ?? s).join(", ")].filter(Boolean).join(" · ")} />
            );
          }
          return (
            <button key={d.id} type="button" aria-pressed={selected} onClick={select}
              className={`relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border-2 bg-white text-left transition-colors motion-reduce:transition-none ${selected ? "border-teal" : "border-brand/15 hover:border-teal/60"}`}>
              <span className="relative block aspect-[4/3] bg-linear-to-br from-teal to-brand">
                <Image src={featured.image} alt="" fill sizes="(min-width: 640px) 300px, 100vw" className="object-cover" />
              </span>
              <span className="block p-3">
                <span className="block font-bold text-ink break-words">{d.nombre}</span>
                <span className="block text-sm text-muted">{featured.tagline}</span>
              </span>
              {selected && <span className="absolute right-2 top-2 grid size-7 place-items-center rounded-full bg-brand text-white"><Icon name="check" size={16} /></span>}
            </button>
          );
        })}
      </div>
      {shown.map((d) => {
        const credit = FEATURED[d.slug]?.credit;
        return credit ? (
          <p key={d.id} className="mt-2 text-xs text-muted">
            Foto de {d.nombre}: <a className="underline" href={credit.source} target="_blank" rel="noopener noreferrer">{credit.author}</a>,{" "}
            <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/deed.es" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> (recortada).
          </p>
        ) : null;
      })}
      {!shown.length && (
        <p className="text-muted">
          {unsure ? "Marca uno o más intereses para ver sugerencias." : "No encontramos ese destino. Prueba con otro nombre."}
        </p>
      )}
      <ErrorText id="destination-error">{errors.destination}</ErrorText>
    </>
  );
}
