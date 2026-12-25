import Link from '@/components/ui/LocaleLink';
const featureLinks = [
  "Mi itinerario →",
  "Mi presupuesto →",
  "Mis experiencias →",
  "Mis documentos →",
  "Mis pagos →",
  "Mi asistente IA →",
];

export default function MyTripSection() {
  return (
    <section id="mi-viaje" className="bg-cream py-16 px-[5%]">
      <div className="max-w-[1440px] mx-auto">
      <div className="bg-brand rounded-3xl px-[8%] py-14 flex flex-col md:flex-row gap-12 items-center">

        {/* LEFT COLUMN */}
        <div className="flex-1">
          <p className="text-gold text-xs font-bold tracking-widest uppercase mb-4">
            MI VIAJE BRASIL
          </p>
          <h2 className="font-heading font-extrabold text-white text-[clamp(32px,5vw,56px)] leading-[1.1] mb-6">
            Todo tu viaje.<br />En un solo lugar.
          </h2>
          <p className="text-brand-light text-[16px] leading-relaxed mb-8 max-w-md">
            Organiza tu ruta, controla tus gastos y descubre experiencias. Tu espacio personal para viajar con mayor confianza.
          </p>
          <Link
            href="/plannerv2"
            className="bg-gold text-brand font-bold px-7 py-3 rounded-full hover:opacity-90 transition-opacity inline-block"
          >
            Comienza a planificar →
          </Link>
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex-1 flex justify-center md:justify-end">
          <div className="bg-[#fffdf8] rounded-2xl p-8 max-w-md w-full">
            <p className="text-teal text-[10px] font-bold tracking-widest uppercase mb-3">
              VISTA DE TU ESPACIO DE VIAJE
            </p>
            <h3 className="font-heading font-bold text-ink text-xl mb-1">
              Mi próximo viaje
            </h3>
            <p className="text-muted text-sm mb-6">
              Elige destino y duración para comenzar.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {featureLinks.map((label) => (
                <button
                  key={label}
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold text-ink hover:bg-[#f0f7f3] hover:border-brand transition-colors cursor-pointer text-left"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>
      </div>
    </section>
  );
}
