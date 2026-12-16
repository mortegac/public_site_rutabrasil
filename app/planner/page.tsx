import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import PlannerLink from "@/components/planner/PlannerLink";
import LandingViewTracker from "@/components/planner/LandingViewTracker";
import { buttonStyles } from "@/components/ui/Button";
import { plannerCreateUrl } from "@/lib/plannerUrls";
import { SITE_URL } from "@/lib/site";

const TITLE = "Planificador de viajes a Brasil gratis | RutaPlanner";
const DESCRIPTION =
  "Arma tu itinerario por Brasil día a día con RutaPlanner: elige destino y duración, ajusta actividades y consulta un presupuesto estimado. Gratis.";
const URL_LANDING = `${SITE_URL}/planner`;
const UPDATED = "2026-12-16";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL_LANDING },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL_LANDING, type: "website", locale: "es_419", images: [{ url: "/destinations/maragogi.jpg", alt: "Playa de Maragogi, Alagoas" }] },
};

const STEPS = [
  { n: "1", title: "Elige tu destino", text: "Indica desde dónde viajas, a qué destino de Brasil quieres ir y cuántos días tendrás." },
  { n: "2", title: "Personaliza tu ruta", text: "RutaPlanner propone un itinerario día a día. Tú fijas, mueves o quitas actividades hasta que se ajuste a tu ritmo." },
  { n: "3", title: "Guarda y lleva tu plan", text: "Tu viaje queda guardado en tu dispositivo para retomarlo desde la opción Mi viaje." },
];

const BENEFITS = [
  { title: "Itinerario editable", text: "Cada día tiene actividades que puedes fijar, mover o reemplazar sin empezar de cero." },
  { title: "Presupuesto estimado", text: "Un cálculo orientativo con precios de referencia en reales; confirma los valores finales con cada proveedor." },
  { title: "Un solo asistente", text: "Creas, ajustas y retomas tu viaje en el mismo lugar, sin repetir datos." },
  { title: "Guardado en tu dispositivo", text: "Tus viajes se conservan en el navegador donde los creaste. Por ahora no se sincronizan entre dispositivos." },
];

const EXAMPLE = [
  { day: "Día 1", text: "Llegada a Maragogi desde el aeropuerto de Maceió (MCZ), instalación y paseo corto por la costa." },
  { day: "Día 2", text: "Salida a las galeras, piscinas naturales sobre arrecifes. Los horarios dependen de la marea." },
  { day: "Día 3", text: "Mañana libre en la playa y regreso con margen antes del vuelo." },
];

const FAQS = [
  { q: "¿RutaPlanner es gratis?", a: "Sí, crear un itinerario en RutaPlanner es gratis. Si en el futuro se ofrecen funciones adicionales, lo indicaremos de forma explícita antes de cualquier cobro." },
  { q: "¿Necesito instalar una aplicación?", a: "No. RutaPlanner funciona en el navegador. La instalación en tu dispositivo es opcional." },
  { q: "¿Dónde se guarda mi viaje?", a: "En el navegador del dispositivo que usas para crearlo. No se comparte automáticamente con otros dispositivos, así que usa siempre el mismo para retomarlo." },
  { q: "¿Qué tan exacto es el presupuesto?", a: "Es una estimación con precios de referencia en reales. Las tarifas, los horarios y la disponibilidad pueden cambiar; verifícalos antes de reservar." },
  { q: "¿Qué destinos puedo planificar?", a: "Los destinos disponibles en el asistente, como Maragogi, Río de Janeiro, Florianópolis, Jericoacoara o Fernando de Noronha. Puedes verlos en la guía de destinos." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage", "@id": `${URL_LANDING}#webpage`, url: URL_LANDING, name: TITLE, description: DESCRIPTION,
      inLanguage: "es", dateModified: UPDATED, isAccessibleForFree: true,
      isPartOf: { "@type": "WebSite", name: "Ruta Brasil", url: SITE_URL },
    },
    {
      "@type": "WebApplication", name: "RutaPlanner", url: plannerCreateUrl(), applicationCategory: "TravelApplication",
      operatingSystem: "Web", description: "Planificador de itinerarios por Brasil, día a día, con presupuesto estimado.", inLanguage: "es",
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

const cta = `${buttonStyles.primary} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`;

export default function PlannerLandingPage() {
  const createUrl = plannerCreateUrl();
  return (
    <>
      <Navbar />
      <LandingViewTracker />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <main className="font-body text-ink">
        <section className="bg-brand text-white" aria-labelledby="planner-title">
          <div className="max-w-[1200px] mx-auto px-[5%] pt-[150px] pb-20 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-gold text-xs font-bold tracking-widest uppercase mb-3">RutaPlanner · Gratis</p>
              <h1 id="planner-title" className="font-heading font-extrabold !text-white !text-[clamp(32px,5vw,52px)] leading-[1.1] mb-5">
                Planificador de viajes a Brasil: tu viaje, organizado en minutos
              </h1>
              <p className="text-brand-light text-[17px] leading-relaxed mb-8 max-w-[520px]">
                Elige destino y duración, ajusta tu itinerario día a día y revisa un presupuesto estimado. Todo en un solo asistente.
              </p>
              <div className="flex flex-wrap gap-3">
                <PlannerLink href={createUrl} placement="planner_landing" intent="create" className={cta}>Crear mi itinerario gratis →</PlannerLink>
                <a href="#ejemplo" className="inline-flex items-center rounded-full border border-white/60 px-7 py-[13px] font-bold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Ver un viaje de ejemplo</a>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image src="/destinations/maragogi.jpg" alt="Playa y aguas turquesa de Maragogi, Alagoas" fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
        </section>

        <section className="max-w-[1200px] mx-auto px-[5%] py-16" aria-labelledby="como-funciona">
          <h2 id="como-funciona" className="font-heading font-extrabold text-[clamp(26px,3.5vw,38px)] mb-8">Cómo funciona</h2>
          <ol className="grid md:grid-cols-3 gap-5 list-none p-0">
            {STEPS.map((s) => (
              <li key={s.n} className="rounded-2xl border border-gray-100 bg-white p-6">
                <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-brand font-bold text-gold" aria-hidden="true">{s.n}</span>
                <h3 className="font-heading font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="ejemplo" className="bg-sand" aria-labelledby="ejemplo-title">
          <div className="max-w-[1200px] mx-auto px-[5%] py-16">
            <p className="text-teal text-xs font-bold tracking-widest uppercase mb-2">Ejemplo ilustrativo</p>
            <h2 id="ejemplo-title" className="font-heading font-extrabold text-[clamp(26px,3.5vw,38px)] mb-3">3 días en Maragogi</h2>
            <p className="text-muted mb-8 max-w-[640px]">
              Es un ejemplo editorial de cómo se ve una ruta; no corresponde al viaje de una persona real. Revisa horarios y precios antes de reservar.
            </p>
            <ul className="grid md:grid-cols-3 gap-5 list-none p-0 mb-8">
              {EXAMPLE.map((d) => (
                <li key={d.day} className="rounded-2xl bg-white p-6">
                  <h3 className="font-heading font-bold text-lg mb-2">{d.day}</h3>
                  <p className="text-sm leading-relaxed">{d.text}</p>
                </li>
              ))}
            </ul>
            <PlannerLink href={plannerCreateUrl({ destino: "maragogi" })} placement="planner_landing" intent="create" destinationId="maragogi" className="inline-block bg-brand text-white font-bold rounded-full px-7 py-3 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal">
              Planifica tu viaje a Maragogi →
            </PlannerLink>
          </div>
        </section>

        <section className="max-w-[1200px] mx-auto px-[5%] py-16" aria-labelledby="beneficios">
          <h2 id="beneficios" className="font-heading font-extrabold text-[clamp(26px,3.5vw,38px)] mb-8">Qué obtienes</h2>
          <ul className="grid md:grid-cols-2 gap-5 list-none p-0">
            {BENEFITS.map((b) => (
              <li key={b.title} className="rounded-2xl border border-gray-100 bg-white p-6">
                <h3 className="font-heading font-bold text-lg mb-2">{b.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{b.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-cream" aria-labelledby="faq">
          <div className="max-w-[820px] mx-auto px-[5%] py-16">
            <h2 id="faq" className="font-heading font-extrabold text-[clamp(26px,3.5vw,38px)] mb-8">Preguntas frecuentes</h2>
            <dl className="flex flex-col gap-6">
              {FAQS.map((f) => (
                <div key={f.q}>
                  <dt className="font-heading font-bold text-lg mb-1">{f.q}</dt>
                  <dd className="text-muted leading-relaxed">{f.a}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-sm text-muted">
              ¿Aún estás eligiendo destino? Revisa la <Link href="/destinos" className="text-teal font-semibold underline">guía de destinos</Link> y el <Link href="/blog" className="text-teal font-semibold underline">blog</Link>. Última actualización: 16 de diciembre de 2026.
            </p>
          </div>
        </section>

        <section className="bg-brand text-center" aria-labelledby="cta-final">
          <div className="max-w-[720px] mx-auto px-[5%] py-16">
            <h2 id="cta-final" className="font-heading font-extrabold !text-white !text-[clamp(26px,3.5vw,38px)] mb-4">Empieza tu itinerario por Brasil</h2>
            <p className="text-brand-light mb-8">Crea tu viaje en unos minutos y ajústalo a tu ritmo.</p>
            <PlannerLink href={createUrl} placement="planner_landing" intent="create" className={cta}>Crear mi itinerario gratis →</PlannerLink>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
