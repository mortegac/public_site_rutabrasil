import Image from "next/image";
import Link from "@/components/ui/LocaleLink";

export default function RutaLivingPromo() {
  return (
    <section className="bg-cream py-8 px-[5%]">
      <div className="max-w-[1440px] mx-auto">
        <div className="bg-brand rounded-3xl overflow-hidden flex flex-col md:flex-row items-center gap-0 min-h-[280px]">

          <div className="flex-1 p-10 md:p-14">
            <p className="text-gold text-xs font-bold tracking-widest uppercase mb-4">
              RUTALIVING
            </p>
            <h2 className="font-heading font-extrabold text-white text-[clamp(24px,3.5vw,42px)] leading-[1.1] mb-5 max-w-sm">
              ¿Y si Brasil fuera tu próximo hogar?
            </h2>
            <p className="text-brand-light text-sm mb-8">
              Explora costos de vida, ciudades y pasos para organizar una mudanza.
            </p>
            <Link
              href="/vivir-en-brasil"
              className="bg-gold text-brand font-bold px-7 py-3 rounded-full hover:opacity-90 transition-opacity inline-block text-sm"
            >
              Explorar orientación →
            </Link>
          </div>

          <div className="flex-1 self-stretch min-h-[240px] relative hidden md:block">
            <Image
              src="/images/floripa-15.jpg"
              alt="Vista aérea de Florianópolis"
              fill
              className="object-cover"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
