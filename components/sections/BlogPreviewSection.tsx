import Image from "next/image";
import Link from "@/components/ui/LocaleLink";

const articles: {
  tag: string;
  title: string;
  desc: string;
  seed: string;
  image?: string;
  href: string;
}[] = [
  {
    tag: "TEMPORADAS",
    title: "Maragogi: cuándo viajar",
    desc: "Prepara tus fechas y revisa las mareas.",
    seed: "maragogi-time",
    href: "/blog/maragogi-cuando-viajar",
  },
  {
    tag: "DESTINOS",
    title: "Florianópolis por primera vez",
    desc: "Consejos para organizar tu estadía.",
    seed: "floripa-first",
    image: "/images/floripa-04.jpg",
    href: "/blog/florianopolis-por-primera-vez",
  },
  {
    tag: "GUÍAS",
    title: "Presupuesto de playa",
    desc: "Calcula los gastos de tus vacaciones.",
    seed: "beach-budget",
    href: "/blog/presupuesto-de-playa",
  },
];

export default function BlogPreviewSection() {
  return (
    <section className="bg-cream py-16 px-[5%]">
      <div className="max-w-[1440px] mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-8 mb-10">
          <div>
            <p className="text-teal text-xs font-bold tracking-widest uppercase mb-3">
              LA REVISTA DE RUTABRASIL.CO
            </p>
            <h2 className="font-heading font-extrabold text-ink text-[clamp(28px,4vw,44px)]">
              Brasil sin filtro.
            </h2>
          </div>
          <Link
            href="/blog"
            className="self-start border border-gray-300 rounded-full px-6 py-3 text-sm font-semibold text-ink hover:border-brand hover:text-brand transition-colors"
          >
            Visitar blog →
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <div
              key={article.seed}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-md transition-shadow"
            >
              <Image
                src={article.image ?? `https://picsum.photos/seed/${article.seed}/800/450`}
                alt={article.title}
                width={800}
                height={450}
                className="w-full object-cover h-[200px]"
              />
              <div className="p-6">
                <p className="text-teal text-xs font-bold tracking-widest uppercase mb-2">
                  {article.tag}
                </p>
                <h3 className="font-heading font-bold text-ink text-xl mb-2">
                  {article.title}
                </h3>
                <p className="text-muted text-sm mb-5">{article.desc}</p>
                <Link
                  href={article.href}
                  className="block text-center md:inline-block md:w-auto border border-gray-300 rounded-full px-5 py-2.5 text-sm font-semibold text-ink hover:border-brand hover:text-brand transition-colors"
                >
                  Conocer más →
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
