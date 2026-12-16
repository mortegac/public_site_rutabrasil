"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { EXAMPLE_DAYS, type ExampleActivity, type WeatherKind } from "./landingContent";

const ICON = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

function WeatherIcon({ kind }: { kind: WeatherKind }) {
  const p = { width: 28, height: 28, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, className: "shrink-0" } as const;
  if (kind === "sun") return <svg {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
  const cloud = "M7 17a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 8.5 4.25 4.25 0 0 1 17.5 17H7z";
  if (kind === "cloud") return <svg {...p}><path d={cloud} /></svg>;
  return <svg {...p}><path d="M7 14a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 5.5 4.25 4.25 0 0 1 17.5 14H7z" /><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3" /></svg>;
}

function Transfer({ label }: { label: string }) {
  return (
    <div className="ml-[21px] min-h-[42px] border-l-2 border-dashed border-[#94c3ad] py-2 pl-3.5 pr-3 text-[11px] text-muted md:ml-[29px] md:pl-[26px]">
      <div className="flex items-center gap-2">
        <span className="text-teal"><svg {...ICON}><rect x="4" y="3" width="16" height="14" rx="2" /><path d="M4 11h16M8 21v-4M16 21v-4" /><circle cx="8" cy="14" r=".5" /><circle cx="16" cy="14" r=".5" /></svg></span>
        <span>{label}</span>
      </div>
    </div>
  );
}

function Activity({ a }: { a: ExampleActivity }) {
  return (
    <article className="grid grid-cols-[45px_minmax(0,1fr)] items-start gap-2 rounded-2xl border border-gray-100 bg-white p-3 md:grid-cols-[59px_minmax(0,1fr)] md:gap-3 md:p-[15px]">
      <time className="pt-1 text-[11px] font-bold text-brand md:text-[13px]">{a.time}</time>
      <div className="min-w-0">
        <h4 className="font-heading font-bold text-sm leading-[1.35] text-ink md:text-base">{a.title}</h4>
        <p className="my-1 text-[11px] text-muted md:text-xs">{a.meta}</p>
        <p className="text-xs font-bold text-brand">{a.price}</p>
      </div>
    </article>
  );
}

/** Vista (sin datos de personas) que reproduce «Itinerario por día» de la PWA, con tabs por día. Todos los paneles van en el HTML; los inactivos, con `hidden`. */
export default function ExampleItinerary() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const last = EXAMPLE_DAYS.length - 1;

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const next = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-cream p-4 md:p-[22px]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-heading font-extrabold text-xl text-ink">Itinerario por día</h3>
        <span className="rounded-full bg-sand px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand">Itinerario de ejemplo</span>
      </div>
      <div role="tablist" aria-label="Días del ejemplo" className="mb-2 grid grid-cols-3 gap-2 p-1">
        {EXAMPLE_DAYS.map((d, i) => {
          const w = d.weather;
          const wText = `${w.label} · lluvia ${w.rain} %`;
          return (
            <button
              key={d.n} type="button" role="tab" id={`ejemplo-tab-${d.n}`} aria-controls={`ejemplo-panel-${d.n}`}
              aria-label={`Día ${d.n}, ${d.theme}. Clima ilustrativo: máxima ${w.max}°, mínima ${w.min}°, ${wText}`}
              aria-selected={i === active} tabIndex={i === active ? 0 : -1}
              ref={(el) => { tabs.current[i] = el; }} onClick={() => setActive(i)} onKeyDown={onKey}
              className={`flex min-h-[132px] cursor-pointer flex-col items-start justify-between rounded-[14px] border p-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal md:min-h-[120px] md:p-3.5 ${i === active ? "border-brand bg-brand text-white" : "border-gray-200 bg-white text-ink hover:border-brand"}`}
            >
              <span className="block">
                <span className="block font-heading font-bold text-sm md:text-base">Día {d.n}</span>
                <span className="block text-[11px] font-semibold opacity-80 md:text-xs">{d.theme}</span>
              </span>
              <span aria-hidden="true" className="block w-full">
                <span className={`flex items-center gap-1.5 ${i === active ? "text-gold" : "text-teal"}`}>
                  <WeatherIcon kind={w.kind} />
                  <span className={`font-heading font-bold text-lg leading-none md:text-2xl ${i === active ? "text-white" : "text-ink"}`}>{w.max}°<span className={`mt-0.5 block whitespace-nowrap text-[11px] md:ml-0.5 md:mt-0 md:inline font-semibold md:text-xs ${i === active ? "text-white/70" : "text-muted"}`}>/ {w.min}°</span></span>
                </span>
                <span className="mt-1 block text-[10px] leading-tight opacity-80 md:text-[11px]">{wText}</span>
              </span>
            </button>
          );
        })}
      </div>
      <p className="mb-4 text-[11px] text-muted">Clima ilustrativo: no es un pronóstico real.</p>
      {EXAMPLE_DAYS.map((d, i) => (
        <div key={d.n} role="tabpanel" id={`ejemplo-panel-${d.n}`} aria-labelledby={`ejemplo-tab-${d.n}`} hidden={i !== active}>
          <h4 className="font-heading font-bold text-lg text-ink">Día {d.n} <span className="font-normal text-muted">· {d.theme}</span></h4>
          <p className="mb-3 text-xs text-muted">{d.activities.length} actividades · Precios por confirmar · Horas orientativas</p>
          <ul className="m-0 list-none p-0">
            {d.activities.map((a) => (
              <li key={a.time}>
                <Activity a={a} />
                {a.transfer && <Transfer label={a.transfer} />}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
