import Image from "next/image";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";

export default function BrazilTeaser() {
  return (
    <section
      className="max-w-[1440px] mx-auto px-[5%] py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
      aria-label="Brasil más allá del folleto"
    >
      {/* Image LEFT — matches HTML .split layout */}
      <div className="relative w-full h-[400px] rounded-2xl overflow-hidden">
        <Image
          src="https://picsum.photos/seed/maragogi-praia/700/450"
          alt="Playa de Carneiros, Pernambuco"
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
          loading="lazy"
        />
      </div>

      {/* Text RIGHT */}
      <div>
        <Eyebrow>Brasil más allá del folleto</Eyebrow>
        <Heading as="h2" className="mt-2">
          El viaje comienza mucho antes del avión.
        </Heading>
        <p className="text-muted mt-5 leading-relaxed">
          Conoce las mareas, las distancias, la temporada y la logística de cada
          región. No necesitas verlo todo en un solo viaje: necesitas una ruta
          que tenga sentido para ti.
        </p>
        <Button href="#rutas" variant="primary" className="mt-8">
          Encuentra tu itinerario →
        </Button>
      </div>
    </section>
  );
}
