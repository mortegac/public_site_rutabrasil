import type { ReactNode } from "react";

export const btnPrimary =
  "min-h-11 rounded-full bg-gold px-6 py-3 font-bold text-brand cursor-pointer hover:brightness-95 disabled:opacity-50 disabled:cursor-not-allowed";
export const btnGhost =
  "min-h-11 rounded-full border border-brand/25 bg-white px-4 py-2 font-semibold text-brand cursor-pointer hover:border-brand disabled:opacity-40 disabled:cursor-not-allowed";
export const inputClass =
  "block w-full min-h-11 scroll-mb-32 rounded-lg border border-brand/30 bg-white px-3 py-2 text-ink aria-invalid:border-red-700";

const PATHS = {
  check: "M20 6 9 17l-5-5",
  left: "M19 12H5M12 19l-7-7 7-7",
  right: "M5 12h14M12 5l7 7-7 7",
  up: "M12 19V5M5 12l7-7 7 7",
  down: "M12 5v14M19 12l-7 7-7-7",
  swap: "M17 3l4 4-4 4M21 7H7M7 21l-4-4 4-4M3 17h14",
  share: "M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7",
  external: "M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
  alert: "M12 8v5M12 16.5v.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",
} as const;

export function Icon({ name, size = 18 }: { name: keyof typeof PATHS; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      <path d={PATHS[name]} />
    </svg>
  );
}

export function ErrorText({ id, children }: { id?: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} role="alert" className="mt-2 flex gap-2 text-sm font-semibold text-red-800">
      <Icon name="alert" />
      <span>{children}</span>
    </p>
  );
}

export function Choice({ selected, onClick, title, hint, lead, disabled }: {
  selected: boolean; onClick: () => void; title: string; hint?: string; lead?: ReactNode; disabled?: boolean;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      disabled={disabled}
      className={`relative min-h-14 min-w-0 rounded-xl border-2 p-3 text-left cursor-pointer transition-colors motion-reduce:transition-none ${
        selected ? "border-teal bg-brand-light" : "border-brand/15 bg-white hover:border-teal/60"
      }`}
    >
      {lead && <span className="block text-2xl leading-none mb-1" aria-hidden="true">{lead}</span>}
      <span className="block pr-5 font-bold text-ink break-words">{title}</span>
      {hint && <span className="block text-xs text-muted">{hint}</span>}
      {selected && <span className="absolute right-2 top-2 text-brand"><Icon name="check" size={16} /></span>}
    </button>
  );
}

export function ChoiceGroup({ legend, error, errorId, columns = "grid-cols-2", dimmed, children }: {
  legend: string; error?: string; errorId?: string; columns?: string; dimmed?: boolean; children: ReactNode;
}) {
  return (
    // Atenuado solo para guiar la vista: sigue siendo clicable y se restaura al pasar el cursor o enfocar.
    <fieldset className={`mb-6 min-w-0 transition motion-reduce:transition-none ${dimmed && !error ? "opacity-45 grayscale hover:opacity-100 hover:grayscale-0 focus-within:opacity-100 focus-within:grayscale-0" : ""}`} aria-describedby={error ? errorId : undefined}>
      <legend className="mb-2 font-bold text-ink">{legend}</legend>
      <div className={`grid gap-2 ${columns}`}>{children}</div>
      <ErrorText id={errorId}>{error}</ErrorText>
    </fieldset>
  );
}

export function TextField({ id, label, error, hint, ...input }: {
  id: string; label: string; error?: string; hint?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "id">) {
  return (
    <div className="mb-4 min-w-0">
      <label htmlFor={id} className="mb-1 block font-bold text-ink">{label}</label>
      <input id={id} name={id} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className={inputClass} {...input} />
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
      <ErrorText id={`${id}-error`}>{error}</ErrorText>
    </div>
  );
}

export function LoadState({ loading, error, retry, label }: { loading: boolean; error: boolean; retry: () => void; label: string }) {
  if (error) {
    return (
      <div role="alert" className="rounded-xl bg-sand p-4 text-brand">
        <p className="font-bold">No pudimos cargar {label}. Revisa tu conexión y vuelve a intentarlo.</p>
        <button type="button" className={`${btnGhost} mt-3`} onClick={retry}>Reintentar</button>
      </div>
    );
  }
  return loading ? <p role="status" className="animate-pulse motion-reduce:animate-none text-muted py-6">Cargando {label}…</p> : null;
}
