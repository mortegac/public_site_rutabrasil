import { INTERESTS, MAX_INTERESTS, type Interest } from "@/lib/plannerv3/types";

export default function Interests({ value, onChange }: { value: Interest[]; onChange: (value: Interest[]) => void }) {
  const toggle = (key: Interest) =>
    onChange(value.includes(key) ? value.filter((k) => k !== key) : [...value, key]);
  return (
    <div role="group" aria-label={`Intereses, elige hasta ${MAX_INTERESTS}`}>
      <span className="lbl">Intereses (hasta {MAX_INTERESTS})</span>
      <div className="chips">
        {INTERESTS.map(([key, label]) => (
          <button key={key} type="button" className="chip" aria-pressed={value.includes(key)}
            disabled={!value.includes(key) && value.length >= MAX_INTERESTS} onClick={() => toggle(key)}>{label}</button>
        ))}
      </div>
    </div>
  );
}
