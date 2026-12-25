import WhatsAppLink from "@/components/partners/WhatsAppLink";
import Link from "@/components/ui/LocaleLink";
import { CardGrid, Section, Shell, pageMetadata, primaryCta, secondaryCta } from "@/components/partners/ui";

const TITLE = "RutaBusiness y RutaPartners: programas comerciales";
const DESCRIPTION =
  "Dos programas en preparación: RutaBusiness para negocios turísticos en Brasil y RutaPartners para creadores, agencias y afiliados de Latinoamérica.";

export const metadata = pageMetadata("/partners", TITLE, DESCRIPTION);

const FAQS = [
  { q: "¿Cuál es la diferencia entre RutaBusiness y RutaPartners?", a: "RutaBusiness es para quien presta un servicio turístico en Brasil. RutaPartners es para quien recomienda RutaBrasil a su comunidad de viajeros en Latinoamérica." },
  { q: "¿Los programas ya están funcionando?", a: "Todavía no. Recibimos solicitudes y las revisamos manualmente. El portal, los enlaces de seguimiento, los pagos y las comisiones no están operativos." },
  { q: "¿Cuesta algo enviar una solicitud?", a: "No. No se realiza ningún cobro. Los planes comerciales son propuestas pendientes de validación." },
  { q: "¿Puedo participar en los dos programas?", a: "Sí, puedes enviar una solicitud en cada uno. Cada solicitud se revisa por separado." },
];

const PROGRAMS = [
  {
    href: "/business",
    name: "RutaBusiness",
    claim: "Más viajeros. Más oportunidades.",
    text: "Para alojamientos, restaurantes, operadores turísticos, transporte y otros servicios en Brasil.",
    cta: "Registrar mi negocio",
    icon: "M4 21V9l8-6 8 6v12M9 21v-6h6v6",
  },
  {
    href: "/partners/afiliados",
    name: "RutaPartners",
    claim: "Tu comunidad. Tus oportunidades.",
    text: "Para creadores de contenido, agencias de viajes, embajadores y afiliados digitales.",
    cta: "Quiero ser partner",
    icon: "M9 8a3 3 0 1 0 0-.01M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.5a3 3 0 0 1 0 5.5M18 14.5c1.8.9 3 2.9 3 5.5",
  },
];

export default function PartnersPage() {
  return (
    <Shell
      crumbs={[{ name: "Programas comerciales", path: "/partners" }]}
      eyebrow="Crezcamos juntos"
      title="Brasil conecta. Nosotros también."
      intro="Estamos construyendo una red que une a los negocios turísticos de Brasil, a quienes comparten sus viajes y a viajeros de toda Latinoamérica."
      service={{ name: "Programas comerciales de RutaBrasil", description: DESCRIPTION }}
      faqs={FAQS}
      actions={
        <>
          <Link href="/business" className={primaryCta}>Tengo un negocio</Link>
          <Link href="/partners/afiliados" className={secondaryCta}>Quiero ser partner</Link>
        </>
      }
    >
      <Section id="programas" title="Elige tu programa">
        <ul className="grid gap-5 md:grid-cols-2">
          {PROGRAMS.map((p) => (
            <li key={p.href} className="flex flex-col items-start rounded-2xl border border-sand-dark bg-white p-7">
              <svg viewBox="0 0 24 24" className="mb-4 h-9 w-9 text-teal" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={p.icon} />
              </svg>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">{p.name}</p>
              <h3 className="font-heading font-extrabold !mb-2 !mt-1 !text-2xl">{p.claim}</h3>
              <p className="mb-6 text-muted">{p.text}</p>
              <Link href={p.href} className="mt-auto rounded-full bg-brand px-7 py-3 font-bold text-white hover:bg-brand-dark">{p.cta}</Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="ciclo" title="Cómo queremos crecer" lead="Es nuestra visión, no un resultado demostrado.">
        <CardGrid
          items={[
            { title: "Afiliados atraen viajeros", text: "Cada recomendación acerca a más personas a planificar su viaje a Brasil." },
            { title: "Viajeros arman itinerarios", text: "Con RutaPlanner deciden dónde dormir, qué hacer y cómo moverse." },
            { title: "Los negocios ganan oportunidades", text: "Las ofertas pertinentes llegan cuando el viajero está decidiendo." },
            { title: "La plataforma mejora", text: "Los ingresos permiten sumar guías, destinos y herramientas, y atraer a más colaboradores." },
          ]}
        />
      </Section>

      <Section id="datos" title="Alianzas de datos" lead="Si tu plataforma quiere integrar presupuestos, destinos o conversión de moneda mediante nuestra API, conversemos. Evaluamos cada caso de forma individual.">
        <div className="flex flex-wrap gap-4">
          <a href="mailto:hola@rutabrasil.co?subject=Alianza%20de%20datos" className="font-bold text-brand underline">hola@rutabrasil.co</a>
          <WhatsAppLink phone="56999398171" text="Hola, quiero conocer los programas de RutaBrasil" className="font-bold text-brand underline">
            Hablar por WhatsApp
          </WhatsAppLink>
        </div>
      </Section>
    </Shell>
  );
}
