import Link from "@/components/ui/LocaleLink";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";

const STEPS = [
  {
    num: "01",
    title: "Temporada y clima",
    desc: "Brasil tiene 5 climas distintos. El Nordeste brilla de jul-dic (sec seco), la Amazonia de jun-oct, Río y São Paulo de abr-jun. Evita carnaval si odias multitudes; vívelo si quieres el espectáculo.",
    detail: "Consulta las condiciones locales según tus destinos exactos.",
  },
  {
    num: "02",
    title: "Entrada y documentos",
    desc: "Los requisitos de visado dependen de tu nacionalidad y del tipo de viaje. Muchas ciudadanías latinoamericanas entran sin visa. Resto: visa de turismo (90 días). Verifica con el consulado.",
    detail: "Policía Federal de Brasil — policiaFederal.gov.br",
  },
  {
    num: "03",
    title: "Dinero y Pix",
    desc: "La moneda es el real (BRL). Pix es el sistema de pago instantáneo más usado. Para extranjeros, la disponibilidad de Pix depende del banco. Lleva tarjeta de débito internacional y algo de efectivo.",
    detail: "Casas de cambio en aeropuertos suelen tener mal tipo. Busca en la ciudad.",
  },
  {
    num: "04",
    title: "Conectividad",
    desc: "Vivo y Claro tienen mejor cobertura. eSIM disponible para turistas en aeropuertos y online. SIM local requiere CPF (número fiscal) — algunas tiendas aceptan pasaporte para turistas.",
    detail: "Apps: WhatsApp es universal. Mapas: Google Maps funciona bien en ciudades.",
  },
];

export default function Logistics() {
  return (
    <section
      id="logistica"
      className="py-20"
      style={{ background: "#F2E5C8" }}
      aria-labelledby="logistica-title"
    >
      <div className="max-w-[1440px] mx-auto px-[5%]">

        {/* Section header — split layout matching Image #15 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end mb-14">
          <div>
            <Eyebrow>Antes de salir</Eyebrow>
            <Heading as="h2" id="logistica-title" className="mt-2">
              Lo que nadie te cuenta{" "}
              <span className="text-teal">hasta que llegas.</span>
            </Heading>
          </div>
          <div className="lg:pb-2">
            <p className="text-muted leading-relaxed max-w-[460px]">
              Todo lo que necesitas resolver antes de subir al avión,
              sin sorpresas desagradables.
            </p>
            <p className="text-teal font-bold text-[12px] tracking-widest uppercase mt-3">
              04 claves para viajar con confianza
            </p>
          </div>
        </div>

        {/* 4 cards — 2×2 grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
          {STEPS.map((s) => (
            <div
              key={s.num}
              className="bg-white rounded-2xl p-6 border border-[#ddd5be] hover:shadow-md transition-shadow"
            >
              <span className="inline-block text-teal text-[12px] font-bold tracking-widest mb-3">
                {s.num} / 04
              </span>
              <h3 className="font-heading font-bold text-[18px] text-ink mb-2">
                {s.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed mb-3">{s.desc}</p>
              <p className="text-teal text-[12px] font-semibold italic">{s.detail}</p>
            </div>
          ))}
        </div>

        {/* CTA bar — Image #16 */}
        <div
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl px-6 py-5"
          style={{ background: "#e8ddbf" }}
        >
          <div>
            <p className="font-heading font-bold text-[16px] text-ink mb-0.5">
              ¿Listo para dar el siguiente paso?
            </p>
            <p className="text-muted text-sm">
              Organiza tu ruta y calcula cuánto necesitas para viajar.
            </p>
          </div>
          <Link
            href="#plan"
            className="inline-flex items-center gap-2 font-bold text-[14px] text-white px-6 py-3 rounded-full whitespace-nowrap hover:opacity-90 transition-opacity"
            style={{ background: "#064E3B" }}
          >
            Planifica tu viaje ↗
          </Link>
        </div>

      </div>
    </section>
  );
}
