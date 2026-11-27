import Heading from "@/components/ui/Heading";

const STYLE_TAGS = [
  { emoji: "🏖", label: "Playas" },
  { emoji: "🌿", label: "Naturaleza" },
  { emoji: "🏛", label: "Cultura" },
  { emoji: "🎉", label: "Fiesta" },
  { emoji: "🧗", label: "Aventura" },
  { emoji: "❤️", label: "Romántico" },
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

          {/* Style tags */}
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

        {/* Placeholder image grid — matches HTML exactly */}
        <div
          className="hidden lg:grid gap-3"
          style={{ gridTemplateColumns: "1fr 1fr", gridTemplateRows: "180px 180px" }}
          aria-hidden="true"
        >
          {/* Salvador Bahia — large, spans 2 rows, teal gradient */}
          <div
            className="rounded-xl grid place-items-center text-center text-white font-semibold text-sm p-3"
            style={{
              gridRow: "span 2",
              background: "linear-gradient(145deg, #009D91, #064E3B)",
            }}
          >
            <span>Salvador Bahia</span>
          </div>
          {/* Lençóis — sand */}
          <div
            className="rounded-xl grid place-items-center text-center font-semibold text-sm p-3"
            style={{ background: "#F2E5C8", color: "#064E3B" }}
          >
            <span>Lençóis Maranhenses</span>
          </div>
          {/* Pantanal — teal gradient */}
          <div
            className="rounded-xl grid place-items-center text-center text-white font-semibold text-sm p-3"
            style={{ background: "linear-gradient(145deg, #009D91, #064E3B)" }}
          >
            <span>Pantanal</span>
          </div>
        </div>
      </div>
    </section>
  );
}
