import Link from "@/components/ui/LocaleLink";
import Tabs from "@/components/partners/Tabs";
import SignupForm from "@/components/partners/SignupForm";
import { BUSINESS_STEPS } from "@/components/partners/content";
import { CardGrid, Journey, Section, Shell, pageMetadata, primaryCta, secondaryCta } from "@/components/partners/ui";
import { VERTICALS } from "@/components/partners/verticals";

const TITLE = "RutaBusiness: registra tu negocio turístico en Brasil";
const DESCRIPTION =
  "Postula tu alojamiento, restaurante, operador turístico o transporte en Brasil para llegar a viajeros de Latinoamérica. Sin cobros activos.";

export const metadata = pageMetadata("/business", TITLE, DESCRIPTION);

const FAQS = [
  { q: "¿Qué negocios pueden postular?", a: "Alojamientos, restaurantes, operadores de tours y experiencias, transporte y otros servicios turísticos en Brasil." },
  { q: "¿Mi negocio se publica al registrarse?", a: "No. Cada solicitud se revisa manualmente y la publicación de perfiles todavía está en preparación." },
  { q: "¿Cuánto cuesta?", a: "Enviar la solicitud es gratis y no hay cobros activos. Los planes Basic, Pro y Premium son una propuesta pendiente de validación." },
  { q: "¿Garantizan reservas o clientes?", a: "No. No prometemos reservas, consultas ni un volumen de visitas." },
  { q: "¿Necesito hablar español?", a: "No es un requisito. El programa contempla presentar tu perfil en español y traducir tus servicios." },
];

export default function BusinessPage() {
  return (
    <Shell
      crumbs={[
        { name: "Programas comerciales", path: "/partners" },
        { name: "Negocios", path: "/business" },
      ]}
      eyebrow="RutaBusiness"
      title="Que te encuentren mientras planifican su viaje"
      intro="Conecta tu negocio turístico con viajeros de Latinoamérica que están organizando sus vacaciones en Brasil."
      service={{ name: "RutaBusiness, programa para negocios turísticos", description: DESCRIPTION }}
      faqs={FAQS}
      actions={
        <>
          <a href="#solicitud" className={primaryCta}>Registrar mi negocio</a>
          <a href="#recorrido" className={secondaryCta}>Ver cómo funcionará</a>
        </>
      }
    >
      <Section id="programa" title="Tu negocio en RutaBusiness">
        <Tabs
          label="Información del programa"
          tabs={[
            { id: "rubros", label: "Elige tu rubro", content: <CardGridLinks /> },
            {
              id: "beneficios",
              label: "Lo que estamos preparando",
              lead: "Funciones previstas; todavía no están disponibles.",
              content: (
                <CardGrid
                  items={[
                    { title: "Perfil comercial en español", text: "Tus servicios explicados en el idioma del viajero, con contacto por WhatsApp." },
                    { title: "Presencia en RutaPlanner", text: "Sugerencias según ciudad, fechas, presupuesto e intereses, con los patrocinios identificados." },
                    { title: "Ofertas y promociones", text: "Gestión de tus servicios y promociones segmentadas." },
                    { title: "Resultados de tu perfil", text: "Estadísticas comerciales para decidir qué mejorar." },
                  ]}
                />
              ),
            },
          ]}
        />
      </Section>

      <Section id="recorrido" title="El recorrido de tu negocio">
        <Journey tone="brand" steps={BUSINESS_STEPS} />
      </Section>

      <Section id="solicitud" title="Registra tu negocio" lead="Envía tus datos para que revisemos la solicitud manualmente.">
        <SignupForm kind="business" />
        <p className="mt-4 text-sm">
          ¿Recomiendas viajes a tu comunidad? Conoce <Link href="/partners/afiliados" className="font-bold underline">RutaPartners</Link>.
        </p>
      </Section>
    </Shell>
  );
}

function CardGridLinks() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {Object.entries(VERTICALS).map(([slug, v]) => (
        <li key={slug}>
          <Link href={`/business/${slug}`} className="block h-full rounded-xl border border-sand-dark bg-white p-6 hover:border-brand">
            <h3 className="font-heading font-bold !mb-2 !text-lg underline">{v.name}</h3>
            <p className="text-sm text-muted">{v.card}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
