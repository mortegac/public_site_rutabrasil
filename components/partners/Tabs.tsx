"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";

interface Tab { id: string; label: string; lead?: string; content: ReactNode }

// Pestañas accesibles (flechas, Inicio/Fin). Todos los paneles quedan en el HTML; solo se oculta el inactivo.
export default function Tabs({ tabs, label }: { tabs: Tab[]; label: string }) {
  const [active, setActive] = useState(0);
  const base = useId();

  function onKey(e: KeyboardEvent<HTMLButtonElement>) {
    const keys: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: tabs.length - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const next = (keys[e.key] + tabs.length) % tabs.length;
    setActive(next);
    document.getElementById(`${base}-tab-${next}`)?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label={label} className="mb-6 flex flex-wrap gap-2 border-b border-sand-dark">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            id={`${base}-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={active === i}
            aria-controls={`${base}-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={onKey}
            className={`-mb-px cursor-pointer rounded-t-lg border-b-4 px-5 py-3 font-heading font-bold transition-colors ${active === i ? "border-teal text-brand" : "border-transparent text-muted hover:text-brand"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.id} id={`${base}-panel-${i}`} role="tabpanel" aria-labelledby={`${base}-tab-${i}`} hidden={active !== i}>
          {t.lead && <p className="mb-6 max-w-[720px] text-muted">{t.lead}</p>}
          {t.content}
        </div>
      ))}
    </div>
  );
}
