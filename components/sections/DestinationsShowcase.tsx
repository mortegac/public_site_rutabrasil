import Image from "next/image";
import Link from "next/link";

const destinations = [
  {
    state: "ALAGOAS",
    name: "Maragogi",
    desc: "Aguas turquesas y piscinas naturales.",
    seed: "maragogi-beach",
    href: "/#destinos",
  },
  {
    state: "SANTA CATARINA",
    name: "Florianópolis",
    desc: "Playas, naturaleza y vida local.",
    seed: "florianopolis-bay",
    href: "/#destinos",
  },
  {
    state: "PERNAMBUCO",
    name: "Praia dos Carneiros",
    desc: "Paisajes tropicales y tranquilidad.",
    seed: "carneiros-beach",
    href: "/#destinos",
  },
];

export default function DestinationsShowcase() {
  return (
    <section id="destinos" className="bg-cream py-16 px-[5%]">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-8 mb-10">
          <div>
            <p className="text-teal text-xs font-bold tracking-widest uppercase mb-3">
              EXPLORA BRASIL
            </p>
            <h2 className="font-heading font-extrabold text-ink text-[clamp(28px,4vw,44px)]">
              Destinos que enamoran.
            </h2>
          </div>
          <p className="text-muted text-sm md:text-right md:max-w-xs">
            Encuentra inspiración para tu próxima ruta.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {destinations.map((dest) => (
            <div
              key={dest.seed}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-md transition-shadow"
            >
              <Image
                src={`https://picsum.photos/seed/${dest.seed}/800/500`}
                alt={dest.name}
                width={800}
                height={500}
                className="w-full object-cover h-[220px]"
              />
              <div className="p-6">
                <p className="text-teal text-xs font-bold tracking-widest uppercase mb-2">
                  {dest.state}
                </p>
                <h3 className="font-heading font-bold text-ink text-xl mb-2">
                  {dest.name}
                </h3>
                <p className="text-muted text-sm mb-5">{dest.desc}</p>
                <Link
                  href={dest.href}
                  className="inline-block border border-gray-300 rounded-full px-5 py-2 text-sm font-semibold text-ink hover:border-brand hover:text-brand transition-colors"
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
