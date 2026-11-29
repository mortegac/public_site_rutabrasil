import Image from "next/image";
import { type ReactNode } from "react";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";

export default function Hero({ children }: { children?: ReactNode }) {
  return (
    <section
      id="inicio"
      className="bg-brand text-white"
      aria-labelledby="hero-title"
    >
      {/* Top area: text panel (left) + image (right) — image is contained within this div's height */}
      <div className="relative">
        <div className="max-w-[1440px] mx-auto flex min-h-[520px]">
          {/* Left: text panel */}
          <div className="w-full md:w-1/2 flex flex-col justify-center pl-[10%] pr-10 pt-[150px] pb-16">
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

        {/* Image: absolute within this div — ends at same y as the text panel bottom, NOT behind the form */}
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
      </div>

      {/* Form slot — below both columns, full content width, dark green padding around */}
      {children && (
        <div className="relative z-10 max-w-[1440px] mx-auto px-[5%] pb-10 pt-2">
          {children}
        </div>
      )}
    </section>
  );
}
