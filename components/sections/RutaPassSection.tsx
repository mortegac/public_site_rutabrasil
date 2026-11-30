import Image from "next/image";

const cards = [
  {
    title: "Kit Maragogi",
    desc: "Prepara tu visita a las piscinas naturales.",
    seed: "maragogi",
  },
  {
    title: "Kit Florianópolis",
    desc: "Organiza playas y desplazamientos.",
    seed: "florianopolis",
  },
  {
    title: "Kit Nordeste",
    desc: "Ideas para combinar destinos de playa.",
    seed: "nordeste-beach",
  },
];

export default function RutaPassSection() {
  return (
    <section id="guias" className="bg-cream py-16 px-[5%]">
      <div className="max-w-[1440px] mx-auto">

        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-8 mb-10">
          <div>
            <p className="text-teal text-xs font-bold tracking-widest uppercase mb-3">
              RUTAPASS · GUÍAS DIGITALES
            </p>
            <h2 className="font-heading font-extrabold text-ink text-[clamp(28px,4vw,44px)]">
              Viaja con todo preparado.
            </h2>
          </div>
          <p className="text-muted text-sm md:max-w-xs">
            Mapas, frases en portugués, listas de viaje y recomendaciones en un solo kit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map(({ title, desc, seed }) => (
            <div
              key={seed}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-md transition-shadow"
            >
              <Image
                src={`https://picsum.photos/seed/${seed}/800/400`}
                alt={title}
                width={800}
                height={400}
                className="w-full object-cover h-[200px]"
              />
              <div className="p-6">
                <p className="text-teal text-xs font-bold tracking-widest uppercase mb-2">
                  GUÍA DIGITAL
                </p>
                <h3 className="font-heading font-bold text-ink text-xl mb-2">
                  {title}
                </h3>
                <p className="text-muted text-sm mb-5">{desc}</p>
                <a
                  href="#"
                  className="inline-block border border-gray-300 rounded-full px-5 py-2 text-sm font-semibold text-ink hover:border-brand hover:text-brand transition-colors"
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
