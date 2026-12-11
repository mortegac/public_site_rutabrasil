const plans = [
  {
    badge: "PLAN POR VIAJE",
    name: "Explorador",
    price: "Gratis",
    featured: false,
    features: [
      "Guías y mapa de destinos",
      "Calculadora básica",
      "Checklist general",
    ],
    cta: "Comenzar gratis →",
    ctaStyle: "outline",
  },
  {
    badge: "PLAN PROPUESTO PRINCIPAL",
    name: "Viajero Pro",
    price: "US$19,90",
    featured: true,
    features: [
      "Todo Explorador",
      "Itinerario IA y presupuesto detallado",
      "Guía descargable y alertas",
    ],
    cta: "Ver disponibilidad →",
    ctaStyle: "primary",
  },
  {
    badge: "PLAN POR VIAJE",
    name: "Viajero Premium",
    price: "US$59,90",
    featured: false,
    features: [
      "Todo Pro",
      "Revisión humana del itinerario",
      "Asesoría de 30 minutos y asistente",
    ],
    cta: "Ver disponibilidad →",
    ctaStyle: "outline",
  },
];

export default function PricingSection() {
  return (
    <section id="planes" className="bg-cream py-16 px-[5%]">
      <div className="max-w-[1440px] mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-8 mb-10">
          <div>
            <p className="text-teal text-xs font-bold tracking-widest uppercase mb-3">
              PLANES POR VIAJE
            </p>
            <h2 className="font-heading font-extrabold text-ink text-[clamp(28px,4vw,44px)]">
              Elige cómo quieres viajar.
            </h2>
          </div>
          <p className="text-muted text-sm md:max-w-xs">
            Precios propuestos para validar el servicio. Sin suscripción mensual al viajero.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={
                plan.featured
                  ? "bg-white rounded-2xl border-2 border-brand shadow-lg p-7 flex flex-col"
                  : "bg-white rounded-2xl border border-gray-200 p-7 flex flex-col"
              }
            >
              {/* Badge */}
              <p className="text-teal text-xs font-bold tracking-widest uppercase mb-3">
                {plan.badge}
              </p>

              {/* Name */}
              <p className="font-heading font-bold text-ink text-xl mb-1">
                {plan.name}
              </p>

              {/* Price */}
              <p className="font-heading font-extrabold text-brand text-[clamp(28px,4vw,40px)] mb-6">
                {plan.price}
              </p>

              {/* Features */}
              <ul className="text-muted text-sm space-y-2 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="text-teal">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              {plan.ctaStyle === "primary" ? (
                <a
                  href="#"
                  className="mt-auto bg-brand text-white rounded-full px-6 py-3 text-sm font-semibold w-full text-center hover:bg-brand-dark transition-colors block"
                >
                  {plan.cta}
                </a>
              ) : (
                <a
                  href="#"
                  className="mt-auto border border-gray-300 rounded-full px-6 py-3 text-sm font-semibold text-ink w-full text-center hover:border-brand hover:text-brand transition-colors block"
                >
                  {plan.cta}
                </a>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
