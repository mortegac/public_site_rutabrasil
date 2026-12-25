import Link from "@/components/ui/LocaleLink";

export default function B2BBanner() {
  return (
    <section className="bg-cream py-8 px-[5%] pb-16">
      <div className="max-w-[1440px] mx-auto">
        <div className="bg-[#e8f3ee] rounded-2xl px-8 py-7 flex flex-col md:flex-row md:items-center gap-6 justify-between">
          <div>
            <p className="text-teal text-xs font-bold tracking-widest uppercase mb-3">
              RUTABUSINESS · RUTAPARTNERS
            </p>
            <h3 className="font-heading font-extrabold text-ink text-[clamp(20px,3vw,36px)] mb-2">
              Conecta con viajeros de Latinoamérica.
            </h3>
            <p className="text-muted text-sm max-w-xl">
              Si tienes un negocio turístico en Brasil o eres un colaborador, descubre nuestra propuesta comercial.
            </p>
          </div>
          <Link
            href="/partners"
            className="bg-brand text-white font-semibold rounded-full px-7 py-3 text-sm hover:bg-brand-dark transition-colors whitespace-nowrap"
          >
            Conocer programa →
          </Link>
        </div>
      </div>
    </section>
  );
}
