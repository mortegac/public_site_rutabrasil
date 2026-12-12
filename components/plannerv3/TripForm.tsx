import { ALL_COUNTRIES, OTHER_COUNTRY } from "@/lib/plannerv2/types";
import { INTERESTS, LIMITS } from "@/lib/plannerv3/types";
import Destinations from "./Destinations";
import type { Planner } from "./usePlanner";

const STEPPERS = [["days", "Días", "días"], ["adults", "Adultos", "adultos"], ["kids", "Niños", "niños"]] as const;
const PRESETS = [["Solo", 1, 0], ["Pareja", 2, 0], ["Familia", 2, 2], ["Amigos", 4, 0]] as const;

export default function TripForm({ p }: { p: Planner }) {
  const s = p.settings;
  return (
    <section className="card" aria-labelledby="pv3-h1">
      <div className="step"><span className="n">1</span><h2 id="pv3-h1">Cuéntanos tu viaje</h2><small>Sin registro</small></div>
      <Destinations p={p} />
      <div className="field who">
        {STEPPERS.map(([key, label, plural]) => (
          <div key={key} role="group" aria-label={label}>
            <span className="lbl">{label}</span>
            <div className="stepper">
              <button type="button" aria-label={`Menos ${plural}`} disabled={s[key] <= LIMITS[key][0]}
                onClick={() => p.change({ [key]: s[key] - 1 }, key, s[key] - 1)}>−</button>
              <output aria-live="polite">{s[key]}</output>
              <button type="button" aria-label={`Más ${plural}`} disabled={s[key] >= LIMITS[key][1]}
                onClick={() => p.change({ [key]: s[key] + 1 }, key, s[key] + 1)}>+</button>
            </div>
          </div>
        ))}
        <div>
          <label htmlFor="pv3-origin">Viajas desde</label>
          <select id="pv3-origin" className="sel" value={p.origin} onChange={(e) => p.setOrigin(e.target.value)}>
            {[...ALL_COUNTRIES, OTHER_COUNTRY].map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <div className="field tight" role="group" aria-label="Atajos de grupo">
        <span className="lbl">Atajos de grupo</span>
        <div className="chips">
          {PRESETS.map(([name, adults, kids]) => (
            <button key={name} type="button" className="chip" aria-pressed={s.adults === adults && s.kids === kids}
              onClick={() => p.change({ adults, kids }, "grupo", name)}>{name}</button>
          ))}
        </div>
      </div>
      <div className="field" role="group" aria-label="Intereses, elige hasta 3">
        <span className="lbl">¿Qué quieres vivir? <span className="soft">Elige hasta 3</span></span>
        <div className="chips">
          {INTERESTS.map(([key, label]) => (
            <button key={key} type="button" className="chip" aria-pressed={s.interests.includes(key)}
              onClick={() => p.toggleInterest(key)}>{label}</button>
          ))}
        </div>
      </div>
    </section>
  );
}
