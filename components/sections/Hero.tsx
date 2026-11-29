import Image from "next/image";
import { type ReactNode } from "react";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";

export default function Hero({ children }: { children?: ReactNode }) {
  return (
    <section
      id="inicio"
      className="relative bg-brand text-white"
      aria-labelledby="hero-title"
    >
      {/* Trip planner form slot — renders above main hero content */}
      {children && (
        <div className="relative z-10 max-w-[1440px] mx-auto px-[5%] pt-[160px] pb-2">
          {children}
        </div>
      )}

      {/* Content wrapper — identical to other sections: max-w-[1440px] mx-auto */}
      <div className="max-w-[1440px] mx-auto flex min-h-[570px]">
        {/* Green text panel: left half, pl-[10%] = 5% of full content width → aligns with px-[5%] below */}
        <div className={`w-full md:w-1/2 flex flex-col justify-center pl-[10%] pr-10 ${children ? 'pt-10' : 'pt-[150px]'} pb-20`}>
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
      </div>

      {/* Image: absolute, from 50vw to right viewport edge — always fills right half regardless of max-width */}
      <figure
        className="hidden md:block absolute inset-y-0 right-0 m-0"
        style={{ left: "50%" }}
      >
        <Image
          src="/hero-bg.jpg"
          alt="Playa del Nordeste brasileño"
          fill
          priority
          className="object-cover"
          sizes="50vw"
        />
        <figcaption className="absolute bottom-5 right-5 bg-[#09291e99] text-white px-3 py-2 rounded-md text-xs">
          Maragogi · Alagoas
        </figcaption>
      </figure>
    </section>
  );
}
