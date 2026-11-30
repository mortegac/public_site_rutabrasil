import Image from "next/image";

const experiences: {
  tag: string;
  title: string;
  desc: string;
  seed: string;
  image?: string;
  href: string;
}[] = [
  {
    tag: "ACTIVIDADES",
    title: "Piscinas naturales",
    desc: "Consulta opciones de excursiones.",
    seed: "piscinas-naturales",
    href: "#herramientas",
  },
  {
    tag: "EXPERIENCIAS",
    title: "Explora la isla",
    desc: "Descubre opciones de recorridos.",
    seed: "isla-brasil",
    image: "/images/floripa-07.webp",
    href: "#herramientas",
  },
  {
    tag: "TRASLADOS",
    title: "Rutas del Nordeste",
    desc: "Planifica traslados entre destinos.",
    seed: "nordeste-route",
    href: "#herramientas",
  },
];

export default function RutaMarketSection() {
  return (
    <section id="herramientas" className="bg-cream py-16 px-[5%]">
      <div className="max-w-[1440px] mx-auto">

        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-8 mb-10">
          <div>
            <p className="text-teal text-xs font-bold tracking-widest uppercase mb-3">
              RUTAMARKET
            </p>
            <h2 className="font-heading font-extrabold text-ink text-[clamp(28px,4vw,44px)] max-w-lg">
              Experiencias que vale la pena vivir.
            </h2>
          </div>
          <div>
            <p className="text-muted text-sm md:max-w-xs">
              Solicita información sobre actividades y traslados. Red de proveedores en desarrollo.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {experiences.map((experience) => (
            <div
              key={experience.seed}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-md transition-shadow"
            >
              <Image
                src={experience.image ?? `https://picsum.photos/seed/${experience.seed}/800/450`}
                alt={experience.title}
                width={800}
                height={450}
                className="w-full object-cover h-[200px]"
              />
              <div className="p-6">
                <p className="text-teal text-xs font-bold tracking-widest uppercase mb-2">
                  {experience.tag}
                </p>
                <h3 className="font-heading font-bold text-ink text-xl mb-2">
                  {experience.title}
                </h3>
                <p className="text-muted text-sm mb-5">{experience.desc}</p>
                <a
                  href={experience.href}
                  className="block text-center md:inline-block md:w-auto border border-gray-300 rounded-full px-5 py-2.5 text-sm font-semibold text-ink hover:border-brand hover:text-brand transition-colors"
                >
                  Conocer más →
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
