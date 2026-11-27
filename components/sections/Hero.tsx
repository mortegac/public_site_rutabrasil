import Image from "next/image";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="bg-brand text-white flex min-h-[570px]"
      aria-labelledby="hero-title"
    >
      {/* Green panel — left column, text aligned with rest of content (px-[10%] = 5vw on 50%-wide col) */}
      <div className="flex flex-col justify-center w-full md:w-1/2 px-[10%] pt-[150px] pb-20 shrink-0">
        <Eyebrow onDark>Brasil sin rodeos · Tu guía en español</Eyebrow>
        <Heading as="h1" id="hero-title" onDark className="mb-6">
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

      {/* Image — right column, fills viewport right edge */}
      <figure className="relative hidden md:block flex-1 m-0 min-h-[570px]">
        <Image
          src="/hero-bg.jpg"
          alt="Playa del Nordeste brasileño"
          fill
          priority
          className="object-cover"
          sizes="55vw"
        />
        <figcaption className="absolute bottom-5 right-5 bg-[#09291e99] text-white px-3 py-2 rounded-md text-xs">
          Maragogi · Alagoas
        </figcaption>
      </figure>
    </section>
  );
}
