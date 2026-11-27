import Image from "next/image";
import Heading from "@/components/ui/Heading";

const STYLE_TAGS = [
  { emoji: "🏖", label: "Playas" },
  { emoji: "🌿", label: "Naturaleza" },
  { emoji: "🏛", label: "Cultura" },
  { emoji: "🎉", label: "Fiesta" },
  { emoji: "🧗", label: "Aventura" },
  { emoji: "❤️", label: "Romántico" },
];

const CARDS = [
  {
    label: "Salvador Bahia",
    src: "/destinations/salvador.jpg",
    span2: true,
  },
  {
    label: "Lençóis Maranhenses",
    src: "/destinations/lencois-maranhenses.jpg",
    span2: false,
  },
  {
    label: "Pantanal",
    src: "/destinations/pantanal.jpg",
    span2: false,
  },
];

export default function Editorial() {
  return (
    <section
      id="celebra"
      className="py-20"
      style={{ background: "#faf6ed" }}
      aria-labelledby="editorial-title"
    >
      <div className="max-w-[1440px] mx-auto px-[5%] grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div>
          <Heading as="h2" id="editorial-title">
            Celebra la vida<br />
            como los{" "}
            <mark
              style={{
                background: "var(--color-gold)",
                color: "var(--color-brand)",
                padding: "0 5px",
                borderRadius: "4px",
              }}
            >
              brasileños
            </mark>
          </Heading>

          <p className="text-muted mt-5 leading-relaxed">
            Brasil no es un destino: es un estado de ánimo. El país más grande
            de Sudamérica combina 8.500&nbsp;km de costa atlántica, el Amazonas,
            el Pantanal, ciudades que nunca duermen y una cultura que absorbe
            todo lo que toca y lo convierte en fiesta.
          </p>
          <p className="text-muted mt-4 leading-relaxed">
            Esta guía no es un folleto turístico. Es la información que
            necesitás para moverte como un local: precios reales, apps, chips,
            Pix, zonas a evitar y los secretos que solo los que ya vivieron allá
            saben.
          </p>

          <div className="flex flex-wrap gap-2 mt-6">
            {STYLE_TAGS.map((t) => (
              <span
                key={t.label}
                className="text-[13px] font-semibold px-[14px] py-2 rounded-full border border-brand text-brand bg-transparent hover:bg-brand hover:text-white transition-colors cursor-default select-none"
              >
                {t.emoji} {t.label}
              </span>
            ))}
          </div>
        </div>

        {/* Image grid */}
        <div
          className="hidden lg:grid gap-3"
          style={{ gridTemplateColumns: "1fr 1fr", gridTemplateRows: "180px 180px" }}
          aria-hidden="true"
        >
          {CARDS.map((card) => (
            <div
              key={card.label}
              className="relative rounded-xl overflow-hidden"
              style={card.span2 ? { gridRow: "span 2" } : undefined}
            >
              <Image
                src={card.src}
                alt={card.label}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 0px, 25vw"
                loading="lazy"
              />
              {/* label overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand/60 to-transparent" />
              <span className="absolute bottom-3 left-3 text-white font-semibold text-sm drop-shadow">
                {card.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
