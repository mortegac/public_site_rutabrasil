'use client';

import { useState } from 'react';

const ORIGINS = [
  'Argentina',
  'Chile',
  'Uruguay',
  'Paraguay',
  'Bolivia',
  'Perú',
  'Colombia',
  'Ecuador',
  'Venezuela',
  'México',
  'España',
];

const TOOLS = [
  {
    product: 'RutaBudget',
    title: '¿Cuánto voy a gastar?',
    desc: 'Calcula alojamiento, comida y transporte.',
    icon: 'wallet',
    href: '#presupuesto',
  },
  {
    product: 'RutaPlanner',
    title: 'Crear mi ruta',
    desc: 'Organiza tus días según tus intereses.',
    icon: 'map',
    href: '#rutas',
  },
  {
    product: 'RutaPay',
    title: 'Pagar con Pix',
    desc: 'Entiende comisiones y alternativas de pago.',
    icon: 'grid4',
    href: '#pagos',
  },
  {
    product: 'RutaAuto',
    title: 'Viajar en auto',
    desc: 'Prepara rutas, peajes y fronteras.',
    icon: 'car',
    href: '#auto',
  },
  {
    product: 'Conectividad',
    title: 'Tener internet',
    desc: 'Compara criterios para elegir SIM o eSIM.',
    icon: 'phone',
    href: '#conectividad',
  },
  {
    product: 'RutaLiving',
    title: 'Mudarse a Brasil',
    desc: 'Planifica tus primeros pasos.',
    icon: 'house',
    href: '#vivir-en-brasil',
  },
];

function IconWallet() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
      <circle cx="17" cy="15" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconMap() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
      <line x1="9" y1="3" x2="9" y2="18" />
      <line x1="15" y1="6" x2="15" y2="21" />
    </svg>
  );
}

function IconGrid4() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="8" height="8" rx="1" />
      <rect x="13" y="3" width="8" height="8" rx="1" />
      <rect x="3" y="13" width="8" height="8" rx="1" />
      <rect x="13" y="13" width="8" height="8" rx="1" />
    </svg>
  );
}

function IconCar() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 17H3v-5l2-5h14l2 5v5h-2" />
      <circle cx="7.5" cy="17" r="1.5" />
      <circle cx="16.5" cy="17" r="1.5" />
      <line x1="9" y1="17" x2="15" y2="17" />
      <path d="M5 12h14" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="7" y="2" width="10" height="20" rx="2" />
      <line x1="12" y1="18" x2="12" y2="18.01" strokeWidth="2" />
    </svg>
  );
}

function IconHouse() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12L12 3l9 9" />
      <path d="M9 21V12h6v9" />
      <path d="M5 10v11h14V10" />
    </svg>
  );
}

function ToolIcon({ icon }: { icon: string }) {
  switch (icon) {
    case 'wallet': return <IconWallet />;
    case 'map':    return <IconMap />;
    case 'grid4':  return <IconGrid4 />;
    case 'car':    return <IconCar />;
    case 'phone':  return <IconPhone />;
    case 'house':  return <IconHouse />;
    default:       return null;
  }
}

export default function SolutionsSection() {
  const [origin, setOrigin] = useState('Chile');

  return (
    <section>
      {/* PART A — Tu viaje desde Chile banner */}
      <div className="bg-[#fffdf8]">
        <div className="max-w-[1440px] mx-auto px-[5%] pt-8 pb-4">
          <div className="w-full bg-[#e8f3ee] rounded-2xl px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="font-heading font-bold text-ink text-lg">Tu viaje desde Chile</p>
              <p className="text-muted text-sm mt-1">
                Organiza tu presupuesto, vuelos y documentación según tu país.
              </p>
            </div>
            <div className="flex flex-col gap-1 sm:items-end">
              <span className="text-xs text-muted uppercase tracking-wide">Mercado de origen</span>
              <select
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-ink bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                {ORIGINS.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* PART B — Tools grid */}
      <div className="bg-[#fffdf8]">
        <div className="max-w-[1440px] mx-auto px-[5%] py-16">
          {/* Header row */}
          <div className="flex items-end justify-between gap-8 mb-10">
            <div>
              <p className="text-teal text-xs font-bold tracking-widest uppercase mb-2">
                SOLUCIONES PARA VIAJEROS
              </p>
              <h2
                className="font-heading font-extrabold text-ink"
                style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}
              >
                ¿Qué necesitas resolver?
              </h2>
            </div>
            <p className="text-muted text-sm max-w-xs text-right hidden md:block">
              Menos horas buscando información. Más tiempo disfrutando Brasil.
            </p>
          </div>

          {/* Cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TOOLS.map((tool) => (
              <a
                key={tool.product}
                href={tool.href}
                className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md transition-shadow cursor-pointer no-underline block"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-[#e8f3ee] flex items-center justify-center mb-4 text-teal">
                  <ToolIcon icon={tool.icon} />
                </div>

                {/* Product name */}
                <p className="text-xs text-muted mb-1">{tool.product}</p>

                {/* Title */}
                <h3 className="font-heading font-bold text-ink text-[18px] mb-2">{tool.title}</h3>

                {/* Description */}
                <p className="text-muted text-sm mb-4">{tool.desc}</p>

                {/* CTA */}
                <span className="text-brand font-semibold text-sm">Explorar →</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
