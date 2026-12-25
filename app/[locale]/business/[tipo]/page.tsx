import Link from "@/components/ui/LocaleLink";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SignupForm from "@/components/partners/SignupForm";
import { BUSINESS_STEPS } from "@/components/partners/content";
import { CardGrid, Journey, Section, Shell, pageMetadata, primaryCta, secondaryCta } from "@/components/partners/ui";
import { VERTICALS } from "@/components/partners/verticals";

// Página estática por tipo; lee params fuera de Suspense (igual que el blog).
export const instant = false;

export function generateStaticParams() {
  return Object.keys(VERTICALS).map((tipo) => ({ tipo }));
}

type Props = { params: Promise<{ tipo: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tipo } = await params;
  const v = VERTICALS[tipo];
  return v ? pageMetadata(`/business/${tipo}`, v.metaTitle, v.description) : {};
}

export default async function VerticalPage({ params }: Props) {
  const { tipo } = await params;
  const v = VERTICALS[tipo];
  if (!v) notFound();

  return (
    <Shell
      crumbs={[
        { name: "Programas comerciales", path: "/partners" },
        { name: "Negocios", path: "/business" },
        { name: v.name, path: `/business/${tipo}` },
      ]}
      eyebrow={`RutaBusiness · ${v.name}`}
      title={v.title}
      intro={v.intro}
      service={{ name: `RutaBusiness para ${v.name.toLowerCase()}`, description: v.description }}
      faqs={v.faqs}
      actions={
        <>
          <a href="#solicitud" className={primaryCta}>Registrar mi negocio</a>
          <Link href="/business#programa" className={secondaryCta}>Ver el programa</Link>
        </>
      }
    >
      <Section id="viajero" title={v.travelerTitle} lead={v.travelerLead}>
        <CardGrid items={v.questions} />
      </Section>

      <Section id="preparar" title="Ten a mano" lead="No necesitas adjuntar nada ahora; te servirá para la revisión y para armar tu perfil.">
        <ul className="max-w-[640px] list-disc pl-5">
          {v.prepare.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </Section>

      <Section id="recorrido" title="Tu recorrido en RutaBusiness">
        <Journey tone="brand" steps={BUSINESS_STEPS} />
      </Section>

      <Section id="solicitud" title="Envía tu solicitud" lead="El tipo de negocio ya viene seleccionado.">
        <SignupForm kind="business" defaultType={v.type} />
      </Section>

      <Section id="otros" title="Otros rubros">
        <ul className="flex flex-wrap gap-4">
          {Object.entries(VERTICALS)
            .filter(([slug]) => slug !== tipo)
            .map(([slug, other]) => (
              <li key={slug}><Link href={`/business/${slug}`} className="font-bold underline">{other.name}</Link></li>
            ))}
          <li><Link href="/business" className="font-bold underline">Todos los negocios</Link></li>
        </ul>
      </Section>
    </Shell>
  );
}
