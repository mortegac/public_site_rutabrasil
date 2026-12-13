import { BUDGETS, INTERESTS, MOBILITY, PACES, UNSURE } from "@/lib/plannerv2/types";
import { activitiesPerDay } from "@/lib/plannerv2/itinerary";
import type { StepProps } from "./stepProps";
import { Choice, ChoiceGroup, TextField } from "./ui";

export function GroupStep({ prefs, update, errors, today }: StepProps & { today: string }) {
  const number = (key: "days" | "adults" | "children", label: string, min: number, max: number) => (
    <TextField id={key} label={label} type="number" inputMode="numeric" min={min} max={max} value={prefs[key]}
      error={errors[key]} onChange={(e) => update({ [key]: e.target.value })} />
  );
  return (
    <div className="grid gap-x-3 sm:grid-cols-2">
      <TextField id="startDate" label="Fecha de inicio (opcional)" type="date" min={today} value={prefs.startDate}
        error={errors.startDate} onChange={(e) => update({ startDate: e.target.value })} hint="Si aún no la sabes, déjala vacía." />
      {number("days", "Días (1 a 30)", 1, 30)}
      {number("adults", "Adultos (1 a 20)", 1, 20)}
      {number("children", "Niños (0 a 20)", 0, 20)}
    </div>
  );
}

export function StyleStep({ prefs, update, errors }: StepProps) {
  // Foco visual en la primera sección sin responder; al completar todo, ninguna se atenúa.
  const next = (["pace", "interests", "budget", "mobility"] as const).find((k) => !prefs[k].length);
  const dim = (k: string) => !!next && next !== k;
  const single = (key: "pace" | "budget" | "mobility", legend: string, options: readonly string[]) => (
    <ChoiceGroup legend={legend} error={errors[key]} errorId={`${key}-error`} dimmed={dim(key)}>
      {options.map((o) => (
        <Choice key={o} title={o} selected={prefs[key] === o} onClick={() => update({ [key]: o })}
          hint={key === "pace" && o !== UNSURE ? `${activitiesPerDay(o)} actividades por día` : undefined} />
      ))}
    </ChoiceGroup>
  );
  const toggle = (o: string) => {
    if (prefs.interests.includes(o)) return update({ interests: prefs.interests.filter((x) => x !== o) });
    update({ interests: o === UNSURE ? [UNSURE] : [...prefs.interests.filter((x) => x !== UNSURE), o] });
  };
  return (
    <>
      {single("pace", "Ritmo", PACES)}
      <ChoiceGroup legend="Intereses (puedes marcar varios)" error={errors.interests} errorId="interests-error" dimmed={dim("interests")}>
        {INTERESTS.map((o) => <Choice key={o} title={o} selected={prefs.interests.includes(o)} onClick={() => toggle(o)} />)}
      </ChoiceGroup>
      {single("budget", "Nivel de presupuesto", BUDGETS)}
      {single("mobility", "Movilidad", MOBILITY)}
    </>
  );
}
