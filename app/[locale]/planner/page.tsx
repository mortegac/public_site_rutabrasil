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
import Reveal from "@/components/planner/Reveal";
import { FAQS } from "@/components/planner/landingContent";
import { buttonStyles } from "@/components/ui/Button";
import { plannerCreateUrl } from "@/lib/plannerUrls";
import LocaleSection from "@/components/sections/LocaleSection";
import { localeBySlug, type Locale } from "@/lib/locales";
import { fetchRate } from "@/lib/rates";
import { SITE_URL } from "@/lib/site";

const UPDATED = "2026-12-24";

// Textos de la landing: con país, hablan de viajar desde allí.
function copy(l?: Locale) {
  const from = l ? ` desde ${l.name}` : "";
  return {
    title: `Planificador de viajes a Brasil${from} gratis | RutaPlanner`,
    description: `Arma tu itinerario por Brasil${from} día a día con RutaPlanner: elige destino y duración, ajusta actividades y consulta un presupuesto estimado. Gratis.`,
    heading: `Planificador de viajes a Brasil${from}: tu viaje, organizado en minutos`,
    url: `${SITE_URL}${l ? `/${l.slug}` : ""}/planner`,
    lang: l ? `es-${l.country}` : "es",
    origen: l?.country.toLowerCase(),
  };
}

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = localeBySlug((await params).locale);
  const { title, description } = copy(l);
  return {
    title: { absolute: title },
    description,
    robots: { index: true, follow: true },
    openGraph: { title, description, type: "website", locale: l ? `es_${l.country}` : "es_419", images: [{ url: "/destinations/maragogi.jpg", alt: "Playa de Maragogi, Alagoas" }] },
  };
}

const STEPS = [
  { n: "1", title: "Elige tu destino", text: "Indica desde dónde viajas, a qué destino de Brasil quieres ir y cuántos días tendrás." },
  { n: "2", title: "Personaliza tu ruta", text: "RutaPlanner propone un itinerario día a día. Tú fijas, mueves o quitas actividades hasta que se ajuste a tu ritmo." },
  { n: "3", title: "Guarda y lleva tu plan", text: "Tu viaje queda guardado en tu dispositivo para retomarlo desde la opción Mi viaje." },
];

const I = (d: string) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;

const BENEFITS = [
  { title: "Itinerario editable", text: "Cada día tiene actividades que puedes fijar, mover o reemplazar sin empezar de cero.", icon: I("M3 6h18M3 12h12M3 18h8M19 15l2 2-4 4h-2v-2z") },
  { title: "Presupuesto y gastos", text: "Un cálculo orientativo con precios de referencia en reales y el control de lo estimado y lo pagado. Confirma los valores finales con cada proveedor.", icon: I("M2 7h20v12H2zM2 11h20M16 15h2") },
  { title: "Calculadora de divisas", text: "Convierte reales a tu moneda sin salir de la app.", icon: I("M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7") },
  { title: "Frases en portugués", text: "Portugués útil con pronunciación para pedir, preguntar y moverte.", icon: I("M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z") },
  { title: "Emergencias", text: "Teléfonos 190, 192 y 193 y contactos del destino a un toque.", icon: I("M12 3 3 7v5c0 5 3.8 8 9 9 5.2-1 9-4 9-9V7zM12 9v5M12 17h.01") },
  { title: "Casas de cambio", text: "Dónde cambiar efectivo en Río de Janeiro.", icon: I("M12 2v20M17 6H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6") },
  { title: "Checklist de viaje", text: "Prepara los documentos y las reservas antes de salir.", icon: I("M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9") },
  { title: "Sin conexión, en tu dispositivo", text: "Tus viajes se guardan en el navegador donde los creaste y puedes usarlos sin señal. Por ahora no se sincronizan entre dispositivos.", icon: I("M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 20h.01M3 3l18 18") },
];

const jsonLdFor = ({ title, description, url, lang, origen }: ReturnType<typeof copy>) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description,
      inLanguage: lang, dateModified: UPDATED, isAccessibleForFree: true,
      isPartOf: { "@type": "WebSite", name: "Ruta Brasil", url: SITE_URL },
    },
    {
      "@type": "WebApplication", name: "RutaPlanner", url: plannerCreateUrl({ origen }), applicationCategory: "TravelApplication",
      operatingSystem: "Web", description: "Planificador de itinerarios por Brasil, día a día, con presupuesto estimado.", inLanguage: lang,
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
});

const cta = `${buttonStyles.primary} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`;

export default async function PlannerLandingPage({ params }: Props) {
  const l = localeBySlug((await params).locale);
  const text = copy(l);
  const createUrl = plannerCreateUrl({ origen: text.origen });
  return (
    <>
      <Navbar />
      <LandingViewTracker />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFor(text)).replace(/</g, "\\u003c") }} />
      <main className="font-body text-ink">
        <section className="relative text-white" aria-labelledby="planner-title">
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
            <div className="rb-hero-in relative max-w-[560px]">
              {/* Solo en móvil: cuadro verde difuminado tras el texto para que se lea sobre la foto. */}
              <div className="absolute -inset-x-6 -inset-y-5 rounded-[2rem] bg-brand/85 blur-lg md:hidden" aria-hidden="true" />
              <p className="relative text-gold text-xs font-bold tracking-widest uppercase mb-3">RutaPlanner · Gratis</p>
              <h1 id="planner-title" className="relative font-heading font-extrabold !text-white !text-[clamp(32px,5vw,52px)] leading-[1.1] mb-5">
                {text.heading}
              </h1>
              <p className="relative text-white/90 text-[17px] leading-relaxed mb-8 max-w-[520px]">
                Elige destino y duración, ajusta tu itinerario día a día y revisa un presupuesto estimado. Todo en un solo asistente.
              </p>
              <div className="relative flex flex-wrap gap-3">
                <PlannerLink href={createUrl} placement="planner_landing" intent="create" className={cta}>Crear mi itinerario gratis <span className="rb-arrow" aria-hidden="true">→</span></PlannerLink>
                <a href="#ejemplo" className="inline-flex items-center rounded-full border border-white/60 px-7 py-[13px] font-bold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Ver un viaje de ejemplo</a>
              </div>
            </div>
          </div>
          {/* Ola del color de la sección siguiente: verde en la versión de un país, crema en la general. */}
          <WaveDivider fill={l ? "#064E3B" : "#fffdf8"} />
        </section>

        {l && <LocaleSection locale={l} rate={await fetchRate(l.currency)} placement="planner_landing" className="" />}

        <section id="como-funciona" className="max-w-[1200px] mx-auto px-[5%] py-16 scroll-mt-24" aria-labelledby="como-funciona-t">
          <h2 id="como-funciona-t" className="font-heading font-extrabold text-ink text-[clamp(28px,4vw,44px)] mb-8">Cómo funciona</h2>
          <ol className="grid md:grid-cols-3 gap-5 list-none p-0">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 90}>
              <div className="rb-lift h-full rounded-2xl border border-gray-100 bg-white p-6">
                <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-brand font-bold text-gold" aria-hidden="true">{s.n}</span>
                <h3 className="font-heading font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{s.text}</p>
              </div>
              </Reveal>
            ))}
          </ol>
        </section>

        <InstallBanner />

        <section id="ejemplo" className="bg-sand" aria-labelledby="ejemplo-title">
          <div className="max-w-[1200px] mx-auto px-[5%] py-16">
            <p className="text-teal text-xs font-bold tracking-widest uppercase mb-2">Ejemplo ilustrativo</p>
            <h2 id="ejemplo-title" className="font-heading font-extrabold text-ink text-[clamp(28px,4vw,44px)] mb-3">3 días en Maragogi</h2>
            <p className="text-muted mb-8 max-w-[640px]">
              Es un itinerario de ejemplo de cómo se ve una ruta; no corresponde al viaje de una persona real. Revisa horarios y precios antes de reservar.
            </p>
            <div className="mb-8"><ExampleItinerary /></div>
            <PlannerLink href={plannerCreateUrl({ origen: text.origen, destino: "maragogi" })} placement="planner_landing" intent="create" destinationId="maragogi" className="inline-block bg-brand text-white font-bold rounded-full px-7 py-3 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal">
              Planifica tu viaje a Maragogi →
            </PlannerLink>
          </div>
        </section>

        <section className="bg-cream" aria-labelledby="beneficios">
          <div className="max-w-[1200px] mx-auto px-[5%] py-16">
            <Reveal>
              <p className="text-[#00776e] text-xs font-bold tracking-widest uppercase mb-2">Todo en un solo lugar</p>
              <h2 id="beneficios" className="font-heading font-extrabold text-ink text-[clamp(28px,4vw,44px)] mb-3">Qué obtienes</h2>
              <p className="text-muted mb-8 max-w-[620px]">Tu itinerario y las herramientas que necesitas durante el viaje, dentro de la misma app.</p>
            </Reveal>
            <ul className="grid gap-4 list-none p-0 sm:grid-cols-2 lg:grid-cols-4">
              {BENEFITS.map((b, i) => (
                <Reveal as="li" key={b.title} delay={(i % 4) * 70}>
                  <div className="rb-lift h-full rounded-2xl border border-gray-100 bg-white p-6">
                    <span className="rb-chip mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-sand text-brand" aria-hidden="true">{b.icon}</span>
                    <h3 className="font-heading font-bold text-ink text-[17px] mb-2">{b.title}</h3>
                    <p className="text-muted text-sm leading-relaxed">{b.text}</p>
                  </div>
                </Reveal>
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
            <p className="mt-8 text-sm text-muted">Última actualización: 24 de diciembre de 2026.</p>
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
