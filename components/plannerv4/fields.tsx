import type { ReactNode } from "react";

export function ErrorLine({ id, children }: { id: string; children?: string }) {
  return children ? <p id={id} className="err" role="alert">{children}</p> : null;
}

export function NumberField({ id, label, value, min, max, error, onChange }: {
  id: string; label: string; value: string; min: number; max: number; error?: string; onChange: (value: string) => void;
}) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} className="ctl" type="number" inputMode="numeric" min={min} max={max} value={value}
        onChange={(e) => onChange(e.target.value)} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} />
      <ErrorLine id={`${id}-error`}>{error}</ErrorLine>
    </div>
  );
}

export function SelectField({ id, label, value, onChange, children }: {
  id: string; label: string; value: string; onChange: (value: string) => void; children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <select id={id} className="ctl" value={value} onChange={(e) => onChange(e.target.value)}>{children}</select>
    </div>
  );
}
