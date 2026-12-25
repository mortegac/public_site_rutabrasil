import Link from "@/components/ui/LocaleLink";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";
import PlannerLink from "@/components/planner/PlannerLink";
import { createHref } from "@/lib/plannerLinks";
import type { Locale } from "@/lib/locales";
import type { PlannerPlacement } from "@/lib/plannerAnalytics";
import type { Rate } from "@/lib/rates";

const CITIES = ["Río de Janeiro", "São Paulo", "Florianópolis"];
const flights = (from: string, to: string) => `https://www.google.com/travel/flights?hl=es&q=${encodeURIComponent(`Vuelos de ${from} a ${to}`)}`;

const card = "rounded-3xl border border-sand bg-cream p-6 flex flex-col gap-3";
const link = "text-teal font-semibold underline underline-offset-2";
const external = { target: "_blank", rel: "noopener noreferrer" } as const;

// `className` por defecto: md:pt deja libre el formulario del hero de la portada, que sobresale sobre esta sección.
export default function LocaleSection({ locale, rate, placement = "locale_home", className = "md:pt-[160px]" }: { locale: Locale; rate: Rate | null; placement?: PlannerPlacement; className?: string }) {
  const money = (v: number) => `${locale.currency} ${new Intl.NumberFormat("es-CL", { maximumFractionDigits: v < 100 ? 2 : 0 }).format(v)}`;
  return (
    <section className={`bg-brand px-[5%] py-16 ${className}`} aria-labelledby="locale-title">
      <div className="mx-auto max-w-[1200px]">
        <Eyebrow onDark className="!text-white">Desde {locale.name}</Eyebrow>
        <Heading as="h2" id="locale-title" onDark className="mb-8">Viaja a Brasil desde {locale.name}</Heading>
        <div className="grid gap-5 md:grid-cols-3">
          <article className={card}>
            <h3 className="font-heading text-lg font-bold text-brand">Documentos</h3>
            <p className="text-sm text-ink">{locale.documents}</p>
            <p className="text-sm text-muted">Las reglas pueden cambiar. Fuente: <a className={link} href={locale.source.url} {...external}>{locale.source.label}</a>.</p>
            {locale.guide && <Link className={`${link} mt-auto text-sm`} href={`/blog/${locale.guide}`}>Ver la guía completa desde {locale.name}</Link>}
          </article>
          <article className={card}>
            <h3 className="font-heading text-lg font-bold text-brand">Tu dinero</h3>
            {rate ? (
              <>
                <p className="font-heading text-2xl font-extrabold text-brand">R$ 100 = {money(rate.valorPorBRL * 100)}</p>
                <p className="text-sm text-muted">Tasa de referencia del {rate.fechaActualizacion.slice(0, 10).split("-").reverse().join("-")}. Tu banco o casa de cambio puede aplicar otra, más comisiones.</p>
              </>
            ) : (
              <p className="text-sm text-muted">La tasa de referencia no está disponible en este momento.</p>
            )}
          </article>
          <article className={card}>
            <h3 className="font-heading text-lg font-bold text-brand">Vuelos desde {locale.city}</h3>
            <p className="text-sm text-ink">Compara horarios y precios actuales:</p>
            <ul className="flex list-none flex-col gap-2 p-0 text-sm">
              {CITIES.map((c) => <li key={c}><a className={link} href={flights(locale.city, c)} {...external}>{locale.city} a {c}</a></li>)}
            </ul>
            <PlannerLink href={createHref({ origen: locale.country.toLowerCase() })} placement={placement} intent="create"
              className="mt-auto inline-flex justify-center rounded-full bg-brand px-5 py-3 text-sm font-bold text-white hover:opacity-90">
              Planificar mi viaje desde {locale.name}
            </PlannerLink>
          </article>
        </div>
      </div>
    </section>
  );
}
