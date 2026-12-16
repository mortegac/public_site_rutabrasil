"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { EXAMPLE_DAYS, type ExampleActivity } from "./landingContent";

const ICON = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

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
        <span className="rounded-full bg-sand px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand">Ejemplo editorial</span>
      </div>
      <div role="tablist" aria-label="Días del ejemplo" className="mb-5 flex gap-2 overflow-x-auto p-1">
        {EXAMPLE_DAYS.map((d, i) => (
          <button
            key={d.n} type="button" role="tab" id={`ejemplo-tab-${d.n}`} aria-controls={`ejemplo-panel-${d.n}`}
            aria-selected={i === active} tabIndex={i === active ? 0 : -1}
            ref={(el) => { tabs.current[i] = el; }} onClick={() => setActive(i)} onKeyDown={onKey}
            className={`flex min-h-16 min-w-[88px] cursor-pointer flex-col items-center justify-center rounded-[14px] border text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${i === active ? "border-brand bg-brand text-white" : "border-gray-200 bg-white text-ink hover:border-brand"}`}
          >
            <span className="font-heading font-bold">Día {d.n}</span>
            <span className="text-[11px] font-semibold opacity-80">{d.theme}</span>
          </button>
        ))}
      </div>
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
