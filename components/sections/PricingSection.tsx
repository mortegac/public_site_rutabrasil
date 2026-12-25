"use client";

import { useState } from "react";
import PrivacyNotice from "@/components/ui/PrivacyNotice";
import PhoneField from "@/components/plannerv2/PhoneField";
import { formatPhone, isValidPhone } from "@/lib/plannerv2/phone";
import Link from '@/components/ui/LocaleLink';

interface Plan {
  badge: string;
  name: string;
  price: string;
  featured: boolean;
  features: string[];
  cta: string;
  ctaStyle: "primary" | "outline";
  waitlist: boolean;
}

const plans: Plan[] = [
  {
    badge: "PLAN POR VIAJE",
    name: "Explorador",
    price: "Gratis",
    featured: false,
    features: ["Guías y mapa de destinos", "Calculadora básica", "Checklist general"],
    cta: "Comenzar gratis →",
    ctaStyle: "outline",
    waitlist: false,
  },
  {
    badge: "Plan recomendado",
    name: "Viajero Pro",
    price: "US$19,90",
    featured: true,
    features: ["Todo Explorador", "Itinerario IA y presupuesto detallado", "Guía descargable y alertas"],
    cta: "Apuntarme a la lista →",
    ctaStyle: "primary",
    waitlist: true,
  },
  {
    badge: "PLAN POR VIAJE",
    name: "Viajero Premium",
    price: "US$59,90",
    featured: false,
    features: ["Todo Pro", "Revisión humana del itinerario", "Asesoría de 30 minutos y asistente"],
    cta: "Apuntarme a la lista →",
    ctaStyle: "outline",
    waitlist: true,
  },
];

export default function PricingSection() {
  const [openPlan, setOpenPlan] = useState<string | null>(null);

  return (
    <section id="planes" className="bg-cream py-16 px-[5%]">
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-8 mb-10">
          <div>
            <p className="text-teal text-xs font-bold tracking-widest uppercase mb-3">PLANES POR VIAJE</p>
            <h2 className="font-heading font-extrabold text-ink text-[clamp(28px,4vw,44px)]">
              Elige cómo quieres viajar.
            </h2>
          </div>
          <p className="text-muted text-sm md:max-w-xs">
            Precios propuestos para validar el servicio. Sin suscripción mensual al viajero.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={
                plan.featured
                  ? "bg-white rounded-2xl border-2 border-brand shadow-lg p-7 flex flex-col"
                  : "bg-white rounded-2xl border border-gray-200 p-7 flex flex-col"
              }
            >
              <p className={plan.featured ? "text-gold text-xs font-bold tracking-widest uppercase mb-3" : "text-teal text-xs font-bold tracking-widest uppercase mb-3"}>
                {plan.badge}
              </p>
              <p className="font-heading font-bold text-ink text-xl mb-1">{plan.name}</p>
              <p className="font-heading font-extrabold text-brand text-[clamp(28px,4vw,40px)] mb-6">{plan.price}</p>
              <ul className="text-muted text-sm space-y-2 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="text-teal">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {plan.waitlist ? (
                <button
                  onClick={() => setOpenPlan(plan.name)}
                  className={
                    plan.ctaStyle === "primary"
                      ? "mt-auto bg-brand text-white rounded-full px-6 py-3 text-sm font-semibold w-full text-center hover:bg-brand-dark transition-colors block cursor-pointer"
                      : "mt-auto border border-gray-300 rounded-full px-6 py-3 text-sm font-semibold text-ink w-full text-center hover:border-brand hover:text-brand transition-colors block cursor-pointer"
                  }
                >
                  {plan.cta}
                </button>
              ) : (
                <Link
                  href="/plannerv2"
                  className="mt-auto border border-gray-300 rounded-full px-6 py-3 text-sm font-semibold text-ink w-full text-center hover:border-brand hover:text-brand transition-colors block"
                >
                  {plan.cta}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>

      {openPlan && <WaitlistModal plan={openPlan} onClose={() => setOpenPlan(null)} />}
    </section>
  );
}

function WaitlistModal({ plan, onClose }: { plan: string; onClose: () => void }) {
  const [form, setForm] = useState({ name: "", email: "" });
  const [dial, setDial] = useState("+56");
  const [digits, setDigits] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 2) return setError("Escribe tu nombre (al menos 2 letras).");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setError("Escribe un correo válido, ej: nombre@dominio.com.");
    if (digits.length < 6 || isValidPhone(`${dial}${digits}`) === false) return setError("Teléfono: escribe un número válido para el país elegido.");
    const phone = `${dial} ${formatPhone(dial, digits)}`;
    setError("");
    // Lista de espera: se guarda en el navegador hasta conectar el backend de captación.
    try {
      const key = "rb-waitlist";
      const prev = JSON.parse(localStorage.getItem(key) || "[]");
      prev.push({ plan, ...form, phone, ts: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(prev));
    } catch {}
    setSent(true);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/45 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl max-w-[460px] w-full p-7 relative">
        <button onClick={onClose} aria-label="Cerrar" className="absolute top-4 right-4 text-muted hover:text-ink text-xl leading-none">×</button>

        {sent ? (
          <div className="text-center py-6">
            <div className="w-14 h-14 rounded-full bg-[#e6f4f3] text-teal flex items-center justify-center mx-auto mb-4 text-2xl">✓</div>
            <h3 className="font-heading font-extrabold text-ink text-xl mb-2">¡Estás en la lista!</h3>
            <p className="text-muted text-sm">
              Serás de los primeros en conocer el plan <b>{plan}</b>. Te escribiremos a <b>{form.email}</b> cuando esté disponible.
            </p>
            <button onClick={onClose} className="mt-6 bg-brand text-white rounded-full px-6 py-2.5 text-sm font-semibold">Listo</button>
          </div>
        ) : (
          <>
            <p className="text-teal text-xs font-bold tracking-widest uppercase mb-1">{plan}</p>
            <h3 className="font-heading font-extrabold text-ink text-xl mb-1">Apúntate para ser el primero en conocer este plan</h3>
            <p className="text-muted text-sm mb-5">Déjanos tus datos y te avisamos apenas abramos el acceso. Sin compromiso.</p>
            <form onSubmit={submit} className="flex flex-col gap-3">
              <label className="text-sm font-semibold text-ink">
                Nombre
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Tu nombre" className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm font-normal outline-none focus:border-brand" />
              </label>
              <label className="text-sm font-semibold text-ink">
                Email
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="nombre@dominio.com" className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm font-normal outline-none focus:border-brand" />
              </label>
              <PhoneField dial={dial} phone={digits} onChange={(p) => { if (p.dial !== undefined) setDial(p.dial); if (p.phone !== undefined) setDigits(p.phone); }} />
              <PrivacyNotice />
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button type="submit" className="mt-2 bg-gold text-brand rounded-full px-6 py-3 text-sm font-bold hover:brightness-95 transition">Apuntarme a la lista →</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
