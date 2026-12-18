import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import WaveDivider from "@/components/ui/WaveDivider";
import PlannerLink from "@/components/planner/PlannerLink";
import LandingViewTracker from "@/components/planner/LandingViewTracker";
import ToolsGrid from "@/components/sections/ToolsGrid";
import ExampleItinerary from "@/components/planner/ExampleItinerary";
import InstallBanner from "@/components/planner/InstallBanner";
import LandingFaq from "@/components/planner/LandingFaq";
import { FAQS } from "@/components/planner/landingContent";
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
        <section className="relative text-white overflow-hidden" aria-labelledby="planner-title">
          {/* Fondo: panorama de Río con degradado a verde a la izquierda (sobre ese
              verde va el texto). La imagen ya trae el degradado, por eso no se usa bg-brand. */}
          <Image
            src="/planner/header-green-meets-rio-sunrise.png"
            alt=""
            aria-hidden="true"
            fill
            priority
            sizes="(max-width: 768px) 2100px, 100vw"
            className="object-cover object-[82%_50%] md:object-center"
          />
          <div className="relative z-10 max-w-[1200px] mx-auto px-[5%] pt-[150px] pb-20">
            <div className="relative max-w-[560px]">
              {/* Solo en móvil: cuadro verde difuminado tras el texto para que se lea sobre la foto. */}
              <div className="absolute -inset-x-6 -inset-y-5 rounded-[2rem] bg-brand/85 blur-lg md:hidden" aria-hidden="true" />
              <p className="relative text-gold text-xs font-bold tracking-widest uppercase mb-3">RutaPlanner · Gratis</p>
              <h1 id="planner-title" className="relative font-heading font-extrabold !text-white !text-[clamp(32px,5vw,52px)] leading-[1.1] mb-5">
                Planificador de viajes a Brasil: tu viaje, organizado en minutos
              </h1>
              <p className="relative text-white/90 text-[17px] leading-relaxed mb-8 max-w-[520px]">
                Elige destino y duración, ajusta tu itinerario día a día y revisa un presupuesto estimado. Todo en un solo asistente.
              </p>
              <div className="relative flex flex-wrap gap-3">
                <PlannerLink href={createUrl} placement="planner_landing" intent="create" className={cta}>Crear mi itinerario gratis →</PlannerLink>
                <a href="#ejemplo" className="inline-flex items-center rounded-full border border-white/60 px-7 py-[13px] font-bold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Ver un viaje de ejemplo</a>
              </div>
            </div>
          </div>
          {/* La ola deja ver el verde del banner de instalación que sigue debajo. */}
          <WaveDivider fill="#064E3B" />
        </section>

        <InstallBanner />

        <section id="como-funciona" className="max-w-[1200px] mx-auto px-[5%] py-16 scroll-mt-24" aria-labelledby="como-funciona-t">
          <h2 id="como-funciona-t" className="font-heading font-extrabold text-ink text-[clamp(28px,4vw,44px)] mb-8">Cómo funciona</h2>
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
            <h2 id="ejemplo-title" className="font-heading font-extrabold text-ink text-[clamp(28px,4vw,44px)] mb-3">3 días en Maragogi</h2>
            <p className="text-muted mb-8 max-w-[640px]">
              Es un itinerario de ejemplo de cómo se ve una ruta; no corresponde al viaje de una persona real. Revisa horarios y precios antes de reservar.
            </p>
            <div className="mb-8"><ExampleItinerary /></div>
            <PlannerLink href={plannerCreateUrl({ destino: "maragogi" })} placement="planner_landing" intent="create" destinationId="maragogi" className="inline-block bg-brand text-white font-bold rounded-full px-7 py-3 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal">
              Planifica tu viaje a Maragogi →
            </PlannerLink>
          </div>
        </section>

        <section className="bg-cream" aria-labelledby="beneficios">
          <div className="max-w-[1200px] mx-auto px-[5%] py-16">
            <h2 id="beneficios" className="font-heading font-extrabold text-ink text-[clamp(28px,4vw,44px)] mb-8">Qué obtienes</h2>
            <ul className="grid md:grid-cols-2 gap-5 list-none p-0">
              {BENEFITS.map((b) => (
                <li key={b.title} className="rounded-2xl border border-gray-100 bg-white p-6">
                  <h3 className="font-heading font-bold text-ink text-[18px] mb-2">{b.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{b.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-white" aria-labelledby="herramientas">
          <div className="max-w-[1200px] mx-auto px-[5%] py-16">
            <p className="text-teal text-xs font-bold tracking-widest uppercase mb-2">Soluciones para viajeros</p>
            <h2 id="herramientas" className="font-heading font-extrabold text-ink text-[clamp(28px,4vw,44px)] mb-10">¿Qué más necesitas resolver?</h2>
            <ToolsGrid hashBase="/" plannerHref="#como-funciona" />
          </div>
        </section>

        <section className="bg-cream" aria-labelledby="faq">
          <div className="max-w-[820px] mx-auto px-[5%] py-16">
            <h2 id="faq" className="font-heading font-extrabold text-ink text-[clamp(28px,4vw,44px)] mb-8">Preguntas frecuentes</h2>
            <LandingFaq />
            <p className="mt-8 text-sm text-muted">Última actualización: 16 de diciembre de 2026.</p>
          </div>
        </section>

        <section className="bg-cream pb-16" aria-labelledby="cta-final">
          <div className="max-w-[1200px] mx-auto px-[5%]">
            <div className="rounded-3xl bg-brand px-6 py-14 text-center md:px-12 md:py-16">
              <h2 id="cta-final" className="font-heading font-extrabold !text-white !text-[clamp(26px,3.5vw,40px)] mb-4">Empieza tu itinerario por Brasil</h2>
              <p className="mx-auto mb-8 max-w-[520px] text-white">Crea tu viaje en unos minutos y ajústalo a tu ritmo.</p>
              <PlannerLink href={createUrl} placement="planner_landing" intent="create" className={cta}>Crear mi itinerario gratis →</PlannerLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
