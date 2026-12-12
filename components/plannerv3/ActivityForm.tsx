import { useEffect, useRef, useState, type FormEvent } from "react";
import { track } from "@/lib/plannerv3/analytics";
import { validateDraft, type Draft, type DraftField } from "@/lib/plannerv3/edit";
import { money } from "@/lib/plannerv3/itinerary";
import { SLOT_TIME, type CatalogItem } from "@/lib/plannerv3/types";
import type { Editor, Planner } from "./usePlanner";

export default function ActivityForm({ p, editor }: { p: Planner; editor: Editor }) {
  const form = useRef<HTMLFormElement>(null);
  const [error, setError] = useState<{ field: DraftField; message: string } | null>(null);
  const { draft, day } = editor;
  const adding = editor.id === null;
  const id = (field: string) => `pv3-ed-${field}`;

  useEffect(() => {
    const el = form.current?.querySelector<HTMLInputElement>("#pv3-ed-name");
    el?.focus();
    el?.scrollIntoView({ block: "nearest" });
  }, [editor.focus]);

  const set = (patch: Partial<Draft>) => p.setEditor({ ...editor, draft: { ...draft, ...patch } });
  const suggest = (item: CatalogItem) => {
    setError(null);
    track("suggestion_used", { destination: p.destination?.nombre ?? "" });
    p.setEditor({
      ...editor, focus: editor.focus + 1,
      draft: { name: item.name, time: SLOT_TIME[item.slot], cost: item.cost ? String(item.cost) : "", note: item.note.slice(0, 140), unknown: item.cost === null },
    });
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateDraft(draft);
    setError(found);
    if (found) return form.current?.querySelector<HTMLInputElement>(`#${id(found.field)}`)?.focus();
    p.submitEditor();
  };

  const used = new Set((p.days ?? []).flat().map((i) => i.name));
  const suggestions = adding ? (p.catalog ?? []).filter((c) => !used.has(c.name)) : [];
  const invalid = (field: DraftField) => ({ "aria-invalid": error?.field === field, "aria-describedby": error?.field === field ? id("error") : undefined });

  return (
    <form ref={form} className="edit" noValidate onSubmit={submit} aria-label={adding ? "Nueva actividad" : "Editar actividad"}>
      <h4>{adding ? `Agregar actividad al día ${day + 1}` : "Editar actividad"}</h4>
      {adding && (suggestions.length ? (
        <>
          <p className="hint">Sugerencias para {p.destination?.nombre}. Toca una para completar el formulario.</p>
          <div className="sugs">
            {suggestions.map((c) => (
              <button key={c.key} type="button" className="chip" onClick={() => suggest(c)}>
                {c.name} · {c.cost === null ? "Precio por confirmar" : c.cost ? money(c.cost) : "Gratis"}
              </button>
            ))}
          </div>
        </>
      ) : (
        <p className="hint">Tu itinerario ya incluye todas las sugerencias de {p.destination?.nombre}. Escribe una actividad propia o quita alguna para volver a verla aquí.</p>
      ))}
      <div className="eg">
        <div className="nm">
          <label htmlFor={id("name")}>Nombre</label>
          <input id={id("name")} className="search" maxLength={80} placeholder="Por ejemplo, clase de surf" value={draft.name}
            onChange={(e) => set({ name: e.target.value })} {...invalid("name")} />
        </div>
        <div>
          <label htmlFor={id("time")}>Hora</label>
          <input id={id("time")} type="time" className="search" value={draft.time} onChange={(e) => set({ time: e.target.value })} {...invalid("time")} />
        </div>
        <div>
          <label htmlFor={id("cost")}>Costo por persona (R$)</label>
          <input id={id("cost")} type="number" min={0} step={1} inputMode="numeric" className="search"
            placeholder={draft.unknown ? "Por confirmar" : "0 si es gratis"} value={draft.cost}
            onChange={(e) => set({ cost: e.target.validity.badInput ? "-1" : e.target.value })} {...invalid("cost")} />
        </div>
        <div className="w">
          <label htmlFor={id("note")}>Nota (opcional)</label>
          <input id={id("note")} className="search" maxLength={140} placeholder="Qué llevar, dónde reservar" value={draft.note}
            onChange={(e) => set({ note: e.target.value })} />
        </div>
      </div>
      <p id={id("error")} className="hint err" role="alert">{error?.message}</p>
      <div className="ea">
        <button type="submit" className="btn primary">{adding ? "Agregar al itinerario" : "Guardar cambios"}</button>
        <button type="button" className="btn ghost" onClick={() => p.setEditor(null)}>Cancelar</button>
      </div>
    </form>
  );
}
