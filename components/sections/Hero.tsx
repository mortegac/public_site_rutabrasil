import Image from "next/image";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="grid grid-cols-1 md:grid-cols-2 bg-brand text-white min-h-[570px]"
      aria-labelledby="hero-title"
    >
      {/* Text panel — pt-[150px] clears the fixed navbar */}
      <div className="flex flex-col justify-center px-[6vw] pt-[150px] pb-20 order-2 md:order-1">
        <Eyebrow onDark>Brasil sin rodeos · Tu guía en español</Eyebrow>
        <Heading as="h1" onDark className="mb-6">
          Brasil te espera.{" "}
          <span className="text-gold">Encuentra tu ruta.</span>
        </Heading>
        <p className="max-w-[490px] text-brand-light text-[17px] leading-relaxed mb-8">
          Playas, rutas, presupuestos honestos y orientación para viajar,
          explorar o comenzar una nueva vida en Brasil.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href="#destinos" variant="primary">
            Explorar destinos →
          </Button>
          <Button href="#vivir-en-brasil" variant="outline">
            Quiero vivir en Brasil
          </Button>
        </div>
      </div>

      {/* Hero image */}
      <figure className="relative min-h-[300px] md:min-h-[570px] order-1 md:order-2 m-0">
        <Image
          src="https://picsum.photos/seed/maragogi-praia/900/700"
          alt="Playa de Maragogi, Alagoas — aguas turquesas del Nordeste brasileño"
          fill
          priority
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <figcaption className="absolute bottom-5 right-5 bg-brand-muted text-white px-3 py-2 rounded-md text-xs">
          Maragogi · Alagoas
        </figcaption>
      </figure>
    </section>
  );
}
