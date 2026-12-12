import type { FieldErrors, Prefs } from "@/lib/plannerv2/types";

export interface StepProps {
  prefs: Prefs;
  update: (patch: Partial<Prefs>) => void;
  errors: FieldErrors;
}
