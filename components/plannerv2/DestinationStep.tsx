import { useState } from "react";
import type { DestinationSummary } from "@/lib/plannerv2/api";
import type { StepProps } from "./stepProps";
import type { Loaded } from "./useLoad";
import { Choice, ChoiceGroup, ErrorText, LoadState, inputClass } from "./ui";

// Estilos que el catálogo declara por destino (Destination.estilosJson).
const STYLES: Record<string, string> = {
  PLAYA: "Playas", NATURALEZA: "Naturaleza", CULTURA: "Cultura", AVENTURA: "Aventura", RELAX: "Relax", CIUDAD: "Ciudad", FIESTA: "Fiesta",
};
// Orden editorial: los destinos más turísticos primero; el resto, alfabético (así llegan de la API).
const TOP = ["rio-de-janeiro", "florianopolis", "buzios", "arraial-do-cabo", "foz-do-iguacu", "ilha-grande", "salvador"];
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
      <div className="grid max-h-[26rem] gap-2 overflow-y-auto p-1 sm:grid-cols-2">
        {shown.map((d) => (
          <Choice
            key={d.id}
            title={d.nombre}
            hint={[d.estado, d.estilos.map((s) => STYLES[s] ?? s).join(", ")].filter(Boolean).join(" · ")}
            selected={prefs.destinationId === d.id}
            onClick={() => update({ destinationId: d.id, destinationName: d.nombre })}
          />
        ))}
      </div>
      {!shown.length && (
        <p className="text-muted">
          {unsure ? "Marca uno o más intereses para ver sugerencias." : "No encontramos ese destino. Prueba con otro nombre."}
        </p>
      )}
      <ErrorText id="destination-error">{errors.destination}</ErrorText>
    </>
  );
}
