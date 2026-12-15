import Link from "next/link";
import SignupForm from "@/components/partners/SignupForm";
import { AFFILIATE_STEPS } from "@/components/partners/content";
import { CardGrid, Journey, Section, Shell, pageMetadata, primaryCta, secondaryCta } from "@/components/partners/ui";

const TITLE = "RutaPartners: programa de afiliados de viajes a Brasil";
const DESCRIPTION =
  "Postula a RutaPartners si eres creador de contenido, agencia o embajador en Latinoamérica. Programa en preparación: revisamos las solicitudes manualmente.";

export const metadata = pageMetadata("/partners/afiliados", TITLE, DESCRIPTION);

const FAQS = [
  { q: "¿Cuánto puedo ganar con RutaPartners?", a: "No lo sabemos y no prometemos ingresos. Las tasas de comisión son una propuesta pendiente de validación y el programa todavía no genera ni paga comisiones." },
  { q: "¿Sobre qué monto se calcularía la comisión?", a: "Sobre ingresos elegibles efectivamente cobrados, descontando devoluciones e impuestos aplicables según las condiciones. No se paga por registros." },
  { q: "¿Recibo mi enlace al enviar la solicitud?", a: "No. La solicitud se revisa manualmente y todavía no existen enlaces de seguimiento, códigos promocionales ni panel." },
  { q: "¿Tengo que invertir dinero?", a: "La propuesta no contempla inversión inicial y enviar la solicitud no tiene costo." },
  { q: "¿Necesito una audiencia mínima?", a: "No hay un mínimo definido. Cuéntanos quién te sigue o a quién asesoras para evaluar tu solicitud." },
];

export default function AfiliadosPage() {
  return (
    <Shell
      crumbs={[
        { name: "Programas comerciales", path: "/partners" },
        { name: "Afiliados", path: "/partners/afiliados" },
      ]}
      eyebrow="RutaPartners"
      title="Comparte Brasil con tu comunidad"
      intro="Recomienda destinos, guías y RutaPlanner a tus viajeros. El programa prevé comisiones por las compras elegibles que se generen con tu recomendación."
      service={{ name: "RutaPartners, programa de afiliados", description: DESCRIPTION }}
      faqs={FAQS}
      actions={
        <>
          <a href="#solicitud" className={primaryCta}>Quiero ser RutaPartner</a>
          <a href="#recorrido" className={secondaryCta}>Ver cómo funcionará</a>
        </>
      }
    >
      <Section id="para-quien" title="Para quién es">
        <CardGrid
          items={[
            { title: "Creadores de contenido", text: "Si publicas sobre viajes, playas o vida en Brasil y tu comunidad te pide recomendaciones." },
            { title: "Agencias de viajes", text: "Si vendes Brasil y quieres sumar herramientas de planificación para tus clientes." },
            { title: "Embajadores", text: "Si vives o viajas seguido a Brasil y orientas a otras personas en español." },
            { title: "Afiliados digitales", text: "Si tienes un sitio, boletín o canal con tráfico interesado en viajar." },
          ]}
        />
      </Section>

      <Section id="herramientas" title="Lo que estamos preparando" lead="Ninguna de estas herramientas está disponible todavía.">
        <CardGrid
          items={[
            { title: "Enlace y código propios", text: "Para identificar las compras que nacen de tu recomendación." },
            { title: "Panel de seguimiento", text: "Para consultar visitas, ventas confirmadas y comisiones." },
            { title: "Material para redes", text: "Piezas gráficas y textos listos para adaptar a tu estilo." },
            { title: "Liquidaciones", text: "Revisión de comisiones aprobadas y pagos, con periodicidad mensual propuesta." },
          ]}
        />
      </Section>

      <Section id="recorrido" title="Tu recorrido como partner">
        <Journey tone="teal" steps={AFFILIATE_STEPS} />
      </Section>

      <Section id="solicitud" title="Envía tu solicitud" lead="La revisamos manualmente. No se crea una cuenta ni se envía un correo automático.">
        <SignupForm kind="partner" />
        <p className="mt-4 text-sm">
          ¿Tienes un negocio turístico en Brasil? Conoce <Link href="/business" className="font-bold underline">RutaBusiness</Link>. Mientras tanto, puedes explorar <Link href="/planner" className="font-bold underline">RutaPlanner</Link> y el <Link href="/blog" className="font-bold underline">blog</Link>.
        </p>
      </Section>
    </Shell>
  );
}
