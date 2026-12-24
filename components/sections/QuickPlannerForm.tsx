'use client';

import { geoCountry } from '@/lib/localeClient';
import { useEffect, useRef, useState } from 'react';
import { ALL_DESTINATIONS } from '@/lib/destinations';
import { trackPlanner, type PlannerErrorCode } from '@/lib/plannerAnalytics';
import {
  PLANNER_DAYS, PLANNER_ORIGINS, isPlannerOrigin, parsePlannerDays, plannerCreateUrl,
} from '@/lib/plannerUrls';

const OTHER = '';
type Field = 'origen' | 'destino' | 'dias';
type Errors = Partial<Record<Field, string>>;
const FIELD_ID: Record<Field, string> = { origen: 'trip-origin', destino: 'trip-destination', dias: 'trip-days' };

const fieldCls = 'w-full border rounded-lg px-3 py-2.5 text-ink bg-white text-sm focus:outline-none focus:ring-2 focus:ring-teal';
const labelCls = 'block text-xs font-semibold text-muted uppercase tracking-wide mb-1.5';

function validate(origen: string, destino: string, dias: string) {
  const errors: Errors = {};
  const codes: PlannerErrorCode[] = [];
  if (origen !== OTHER && !isPlannerOrigin(origen)) {
    errors.origen = 'Desde dónde viajas: elige un país de la lista.';
    codes.push('invalid_origin');
  }
  if (!ALL_DESTINATIONS.some((d) => d.slug === destino)) {
    errors.destino = 'Destino: elige un destino de la lista.';
    codes.push('invalid_destination');
  }
  const days = parsePlannerDays(dias.trim());
  if (days === undefined) {
    errors.dias = `Duración: escribe un número entero de ${PLANNER_DAYS.min} a ${PLANNER_DAYS.max} días, sin decimales (por ejemplo, 7).`;
    codes.push('invalid_days');
  }
  return { errors, codes, days };
}

/** Formulario rápido de la home: valida y entrega al asistente de la PWA (/crear). No pide contacto ni crea viajes. */
export default function QuickPlannerForm({ defaultOrigin }: { defaultOrigin?: string }) {
  const [origen, setOrigen] = useState(defaultOrigin ?? 'cl');
  const [destino, setDestino] = useState('rio-de-janeiro');
  const [dias, setDias] = useState('7');
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const touchedOrigin = useRef(false);
  const lock = useRef(false);

  // País según la preferencia del selector del header, solo si la persona aún no eligió otro.
  useEffect(() => {
    // En la portada de un país manda ese país.
    let saved: string | undefined;
    try { saved = localStorage.getItem('rb-country')?.toLowerCase(); } catch {}
    // Preferencia guardada o, sin ella, el país de la visita.
    if (!defaultOrigin) {
      void Promise.resolve(saved ?? geoCountry()).then((c) => {
        const code = c.toLowerCase();
        if (isPlannerOrigin(code) && !touchedOrigin.current) setOrigen(code);
      });
    }
    const reset = (ev: PageTransitionEvent) => { if (ev.persisted) { lock.current = false; setSubmitting(false); } };
    window.addEventListener('pageshow', reset);
    return () => window.removeEventListener('pageshow', reset);
  }, [defaultOrigin]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (lock.current) return;
    const { errors: found, codes, days } = validate(origen, destino, dias);
    setErrors(found);
    if (codes.length || days === undefined) {
      codes.forEach((error_code) => trackPlanner({ name: 'planner_error', stage: 'home_quick_form', error_code }));
      const first = (['origen', 'destino', 'dias'] as const).find((k) => found[k]);
      if (first) document.getElementById(FIELD_ID[first])?.focus();
      return;
    }
    lock.current = true;
    setSubmitting(true);
    trackPlanner({ name: 'planner_form_submit', placement: 'home_quick_form', origin_country: origen === OTHER ? 'other' : origen, destination_id: destino, days });
    window.location.assign(plannerCreateUrl({ origen: origen === OTHER ? undefined : origen, destino, dias: days }));
  }

  const border = (k: Field) => (errors[k] ? 'border-red-600' : 'border-gray-200');
  const err = (k: Field) =>
    errors[k] ? <p id={`${FIELD_ID[k]}-err`} className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p> : null;
  const described = (k: Field) => (errors[k] ? `${FIELD_ID[k]}-err` : undefined);

  return (
    <form
      // Sin JavaScript, el envío nativo (GET) produce la misma URL del contrato.
      action={plannerCreateUrl()}
      method="get"
      noValidate
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-[0_25px_50px_-12px_rgba(6,78,59,0.35),0_8px_20px_-6px_rgba(0,0,0,0.12)] border-2 border-gray-400/60 px-6 py-5 flex flex-col md:flex-row md:items-start gap-4"
      aria-label="Planificador de viaje"
    >
      <div className="flex-1 min-w-0">
        <label htmlFor="trip-origin" className={labelCls}>¿Desde dónde viajas?</label>
        <select
          id="trip-origin" name="origen" value={origen}
          onChange={(e) => { touchedOrigin.current = true; setOrigen(e.target.value); }}
          aria-invalid={!!errors.origen} aria-describedby={described('origen')}
          className={`${fieldCls} ${border('origen')} appearance-none cursor-pointer`}
        >
          {PLANNER_ORIGINS.map((o) => <option key={o.code} value={o.code}>{o.name}</option>)}
          <option value={OTHER}>Otro país</option>
        </select>
        {err('origen')}
      </div>

      <div className="flex-1 min-w-0">
        <label htmlFor="trip-destination" className={labelCls}>Destino</label>
        <select
          id="trip-destination" name="destino" value={destino}
          onChange={(e) => setDestino(e.target.value)}
          aria-invalid={!!errors.destino} aria-describedby={described('destino')}
          className={`${fieldCls} ${border('destino')} appearance-none cursor-pointer`}
        >
          {ALL_DESTINATIONS.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
        </select>
        {err('destino')}
      </div>

      <div className="w-full md:w-44 shrink-0">
        <label htmlFor="trip-days" className={labelCls}>Duración (días)</label>
        <input
          id="trip-days" name="dias" type="number" inputMode="numeric" step={1}
          min={PLANNER_DAYS.min} max={PLANNER_DAYS.max} value={dias}
          onChange={(e) => setDias(e.target.value)}
          aria-invalid={!!errors.dias} aria-describedby={described('dias')}
          className={`${fieldCls} ${border('dias')}`}
        />
        {err('dias')}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="shrink-0 md:mt-[22px] bg-brand text-white font-semibold rounded-xl px-7 py-3 hover:bg-brand-dark transition-colors whitespace-nowrap text-sm cursor-pointer disabled:opacity-60 disabled:cursor-wait focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
      >
        {submitting ? 'Abriendo el planificador…' : 'Planificar gratis →'}
      </button>
    </form>
  );
}
