'use client';

import { useState } from 'react';
import { ALL_DESTINATIONS } from '@/lib/destinations';
import { isHandoffOn } from '@/lib/plannerLinks';
import QuickPlannerForm from './QuickPlannerForm';

const ORIGINS = [
  'Argentina', 'Chile', 'Uruguay', 'Paraguay', 'Bolivia',
  'Perú', 'Colombia', 'Ecuador', 'Venezuela', 'México',
  'España', 'Otro',
];

export default function TripPlannerForm() {
  // Flag encendido: entrega a la PWA. Apagado: formulario previo, sin cambios.
  return isHandoffOn() ? <QuickPlannerForm /> : <LegacyTripPlannerForm />;
}

function LegacyTripPlannerForm() {
  const [origin, setOrigin] = useState('Chile');
  const [destination, setDestination] = useState('maragogi');
  const [days, setDays] = useState(7);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const destName = ALL_DESTINATIONS.find(d => d.slug === destination)?.name ?? '';
    const params = new URLSearchParams({ desde: origin, destino: destName, dias: String(days) });
    window.location.href = `/plannerv2?${params}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-[0_25px_50px_-12px_rgba(6,78,59,0.35),0_8px_20px_-6px_rgba(0,0,0,0.12)] border-2 border-gray-400/60 px-6 py-5 flex flex-col md:flex-row md:items-end gap-4"
      aria-label="Planificador de viaje"
    >
      {/* Origen */}
      <div className="flex-1 min-w-0">
        <label
          htmlFor="trip-origin"
          className="block text-xs font-semibold text-muted uppercase tracking-wide mb-1.5"
        >
          ¿Desde dónde viajas?
        </label>
        <select
          id="trip-origin"
          value={origin}
          onChange={e => setOrigin(e.target.value)}
          className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-ink bg-white text-sm focus:outline-none focus:ring-2 focus:ring-teal appearance-none cursor-pointer"
        >
          {ORIGINS.map(o => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </div>

      {/* Destino */}
      <div className="flex-1 min-w-0">
        <label
          htmlFor="trip-destination"
          className="block text-xs font-semibold text-muted uppercase tracking-wide mb-1.5"
        >
          Destino
        </label>
        <select
          id="trip-destination"
          value={destination}
          onChange={e => setDestination(e.target.value)}
          className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-ink bg-white text-sm focus:outline-none focus:ring-2 focus:ring-teal appearance-none cursor-pointer"
        >
          {ALL_DESTINATIONS.map(d => (
            <option key={d.slug} value={d.slug}>{d.name}</option>
          ))}
        </select>
      </div>

      {/* Duración */}
      <div className="w-full md:w-44 shrink-0">
        <label
          htmlFor="trip-days"
          className="block text-xs font-semibold text-muted uppercase tracking-wide mb-1.5"
        >
          Duración (días)
        </label>
        <input
          id="trip-days"
          type="number"
          min={1}
          max={60}
          value={days}
          onChange={e => setDays(Math.max(1, Number(e.target.value)))}
          className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-ink text-sm focus:outline-none focus:ring-2 focus:ring-teal"
        />
      </div>

      {/* CTA */}
      <button
        type="submit"
        className="shrink-0 bg-brand text-white font-semibold rounded-xl px-7 py-3 hover:bg-brand-dark transition-colors whitespace-nowrap text-sm cursor-pointer"
      >
        Planificar gratis →
      </button>
    </form>
  );
}
