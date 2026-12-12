import { useState } from "react";
import { FLAGS, MAIN_COUNTRIES, MORE_COUNTRIES, OTHER_COUNTRY } from "@/lib/plannerv2/types";
import type { StepProps } from "./stepProps";
import { Choice, ChoiceGroup } from "./ui";

export default function OriginStep({ prefs, update, errors }: StepProps) {
  const fromMore = (MORE_COUNTRIES as readonly string[]).includes(prefs.origin);
  const [open, setOpen] = useState(fromMore);
  const card = (c: string) => (
    <Choice key={c} title={c} lead={FLAGS[c]} selected={prefs.origin === c} onClick={() => update({ origin: c })} />
  );
  return (
    <ChoiceGroup legend="País de origen" error={errors.origin} errorId="origin-error" columns="grid-cols-2 sm:grid-cols-3">
      {MAIN_COUNTRIES.map(card)}
      <Choice
        title={OTHER_COUNTRY}
        lead={FLAGS[OTHER_COUNTRY]}
        selected={open}
        onClick={() => {
          setOpen(true);
          if (!fromMore) update({ origin: "" });
        }}
      />
      {(open || fromMore) && MORE_COUNTRIES.map(card)}
    </ChoiceGroup>
  );
}
