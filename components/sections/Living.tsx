import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";

const CARDS = [
  {
    icon: "📋",
    title: "Residencia y documentos",
    items: [
      "Verifica requisitos de visado según tu nacionalidad",
      "Distintos tipos de visa: turismo, trabajo, inversión",
      "Registro en la Policía Federal una vez en Brasil",
      "CPF (número fiscal) — imprescindible para abrir cuenta y contratos",
    ],
  },
  {
    icon: "💰",
    title: "Costo de vida",
    items: [
      "Varía mucho entre São Paulo/Río y el interior",
      "Alquiler: desde R$1.200/mes ciudades pequeñas, R$3.000+ en capitales",
      "Supermercado y transporte local más económicos que Europa/EEUU",
      "Plano de saúde (seguro médico) recomendable: desde R$400/mes",
    ],
  },
  {
    icon: "🌱",
    title: "Adaptación",
    items: [
      "El portugués de Brasil difiere del europeo — acento y vocabulario propios",
      "Cultura muy cálida y de contacto; puntualidad es flexible en lo social",
      "Comunidades de expatriados activas en São Paulo, Florianópolis y Río",
      "Apps: WhatsApp es el canal de comunicación universal",
    ],
  },
];

export default function Living() {
  return (
    <section
      id="vivir-en-brasil"
      className="max-w-[1440px] mx-auto px-[5%] py-20"
      aria-labelledby="vivir-title"
    >
      <Eyebrow>Para los que van a quedarse</Eyebrow>
      <Heading as="h2" id="vivir-title" className="mb-2">
        Vivir en Brasil,{" "}
        <em className="text-teal not-italic">paso a paso.</em>
      </Heading>
      <p className="text-muted mb-10 max-w-[560px]">
        Información orientativa para quienes consideran instalarse. Verifica
        con fuentes oficiales antes de tomar decisiones.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CARDS.map((c) => (
          <div
            key={c.title}
            className="bg-white border border-[#e2e6df] rounded-[12px] p-6 hover:shadow-lg transition-shadow"
          >
            <span className="text-3xl" aria-hidden="true">{c.icon}</span>
            <h3 className="font-heading font-bold text-[18px] text-ink mt-3 mb-4">
              {c.title}
            </h3>
            <ul className="space-y-2">
              {c.items.map((item) => (
                <li key={item} className="flex gap-2 text-sm text-muted">
                  <span className="text-teal font-bold mt-0.5" aria-hidden="true">→</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="text-center mt-8 text-muted text-sm">
        Esta información es orientativa. Consulta fuentes oficiales del gobierno
        brasileño y asesores legales para decisiones concretas.
      </p>
    </section>
  );
}
