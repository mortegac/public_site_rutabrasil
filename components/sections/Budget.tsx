"use client";

import { useState } from "react";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";

type Inputs = {
  travelers: number;
  days: number;
  accomPerNight: number;
  dailyPerPerson: number;
  extras: number;
  buffer: number;
};

const DEFAULTS: Inputs = {
  travelers: 2,
  days: 7,
  accomPerNight: 250,
  dailyPerPerson: 150,
  extras: 300,
  buffer: 10,
};

function calcTotal(i: Inputs): number {
  const accom = i.accomPerNight * i.days;
  const food = i.dailyPerPerson * i.days * i.travelers;
  const sub = accom + food + i.extras;
  return Math.round(sub * (1 + i.buffer / 100));
}

function StepField({
  label,
  id,
  value,
  onChange,
  min = 0,
  step = 1,
}: {
  label: string;
  id: keyof Inputs;
  value: number;
  onChange: (k: keyof Inputs, v: number) => void;
  min?: number;
  step?: number;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={`field-${id}`} className="text-[13px] font-medium" style={{ color: "#52685c" }}>
        {label}
      </label>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChange(id, Math.max(min, value - step))}
          className="w-8 h-8 rounded-lg border border-[#c8d4c0] text-brand font-bold text-lg flex-shrink-0 hover:bg-[#eaf3ec] transition-colors"
          aria-label={`Reducir ${label}`}
        >
          −
        </button>
        <input
          id={`field-${id}`}
          type="number"
          value={value}
          min={min}
          step={step}
          onChange={(e) => onChange(id, Number(e.target.value))}
          className="flex-1 rounded-xl border border-[#d8e3d9] bg-white px-4 py-3 text-ink text-[15px] font-medium focus:outline-none focus:ring-2 focus:ring-teal focus:border-teal transition-colors"
          aria-label={label}
        />
        <button
          type="button"
          onClick={() => onChange(id, value + step)}
          className="w-8 h-8 rounded-lg border border-[#c8d4c0] text-brand font-bold text-lg flex-shrink-0 hover:bg-[#eaf3ec] transition-colors"
          aria-label={`Aumentar ${label}`}
        >
          +
        </button>
      </div>
    </div>
  );
}

export default function Budget() {
  const [inputs, setInputs] = useState<Inputs>(DEFAULTS);

  const set = (k: keyof Inputs, v: number) =>
    setInputs((prev) => ({ ...prev, [k]: v }));

  const total = calcTotal(inputs);
  const totalFormatted = total.toLocaleString("pt-BR", { minimumFractionDigits: 2 });
  const totalUsd = Math.round(total / 5.6);

  return (
    <section
      id="presupuesto"
      className="bg-brand py-20"
      aria-labelledby="presupuesto-title"
    >
      <div className="max-w-[1440px] mx-auto px-[5%] grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left — text */}
        <div>
          <Eyebrow onDark>Presupuestos honestos</Eyebrow>
          <Heading as="h2" onDark id="presupuesto-title" className="mt-2">
            ¿Cuánto necesitas para viajar?
          </Heading>
          <p className="text-white mt-5 leading-relaxed max-w-[480px]">
            Calcula una estimación en reales brasileños con tus propios precios.
            Ajusta alojamiento, alimentación, transporte y actividades.
          </p>
          <p className="text-brand-light/60 text-sm mt-4 max-w-[480px]">
            Los valores iniciales son ejemplos editables, no tarifas verificadas.
            No incluye vuelos internacionales.
          </p>
        </div>

        {/* Right — white card form */}
        <div className="bg-white rounded-2xl p-7 shadow-[0_8px_40px_#09291e30]">
          <div className="flex flex-col gap-4">
            <StepField label="Viajeros" id="travelers" value={inputs.travelers} onChange={set} min={1} />
            <StepField label="Días" id="days" value={inputs.days} onChange={set} min={1} />
            <StepField label="Alojamiento por noche, total (R$)" id="accomPerNight" value={inputs.accomPerNight} onChange={set} min={0} step={50} />
            <StepField label="Gasto diario por persona (R$)" id="dailyPerPerson" value={inputs.dailyPerPerson} onChange={set} min={0} step={25} />
            <StepField label="Otros gastos totales (R$)" id="extras" value={inputs.extras} onChange={set} min={0} step={100} />
            <StepField label="Reserva para imprevistos (%)" id="buffer" value={inputs.buffer} onChange={set} min={0} step={5} />
          </div>

          {/* Total */}
          <div className="mt-6 pt-5 border-t border-[#e8ede9]">
            <p className="text-[13px] font-medium text-muted mb-1">Total estimado</p>
            <p
              className="font-heading font-bold leading-none"
              style={{ fontSize: "clamp(32px,4vw,48px)", color: "#064E3B" }}
            >
              R$ {totalFormatted}
            </p>
            <p className="text-muted text-xs mt-2">
              ≈ USD {totalUsd.toLocaleString("es")} · tipo de cambio referencial
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
