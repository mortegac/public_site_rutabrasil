import Link from "@/components/ui/LocaleLink";
import Heading from "@/components/ui/Heading";

const FEATURES = [
  {
    num: "01",
    label: "Viaja",
    desc: "Encuentra playas, ciudades y naturaleza para tu próxima aventura.",
    cta: "Descubre Brasil →",
    href: "#donde-ir",
  },
  {
    num: "02",
    label: "Explora",
    desc: "Organiza tu itinerario y calcula tus gastos antes de salir.",
    cta: "Calcula tu presupuesto →",
    href: "#presupuesto",
  },
  {
    num: "03",
    label: "Vive",
    desc: "Conoce los primeros pasos para preparar una mudanza.",
    cta: "Empieza aquí →",
    href: "#vivir",
  },
] as const;

export default function Features() {
  return (
    <section
      className="bg-cream border-b border-[#e2e6df]"
      aria-label="Un país, muchas formas de vivirlo"
    >
      <div className="max-w-[1440px] mx-auto px-[5%] py-12">
        <p className="text-muted text-sm font-semibold mb-8 tracking-wide uppercase text-[11px]">
          Un país, muchas formas de vivirlo
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {FEATURES.map((f) => (
            <article key={f.num} className="flex flex-col gap-2">
              <span className="text-gold font-heading font-extrabold text-[13px]">
                {f.num} /
              </span>
              <Heading as="h3" className="mb-1">{f.label}</Heading>
              <p className="text-muted text-sm leading-relaxed">{f.desc}</p>
              <Link
                href={f.href}
                className="text-teal font-bold text-sm hover:text-brand transition-colors"
              >
                {f.cta}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
