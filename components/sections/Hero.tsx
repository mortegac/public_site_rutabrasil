import Image from "next/image";
import { type ReactNode } from "react";
import { buttonStyles } from "@/components/ui/Button";
import PlannerLink from "@/components/planner/PlannerLink";
import { createHref } from "@/lib/plannerLinks";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";
import WaveDivider from "@/components/ui/WaveDivider";

export default function Hero({ children, waveFill = "#ffffff" }: { children?: ReactNode; waveFill?: string }) {
  return (
    <section
      id="inicio"
      className="relative text-white flow-root"
      aria-labelledby="hero-title"
    >
      {/* Fondo: Copacabana con degradado a verde a la izquierda (sobre ese verde va el texto).
          La imagen ya trae el degradado, por eso la sección no usa bg-brand. */}
      <Image
        src="/header-rio-copacabana.png"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="(max-width: 768px) 2100px, 100vw"
        className="object-cover object-[80%_50%] md:object-center"
      />

      {/* Text panel — left half */}
      <div className="max-w-[1440px] mx-auto flex min-h-[520px]">
        <div className="relative w-full md:w-1/2 flex flex-col justify-center pl-[10%] pr-10 pt-[150px] pb-16">
          {/* Solo en móvil: cuadro verde difuminado tras el texto para que se lea sobre la foto. */}
          <div className="absolute inset-x-3 top-[130px] bottom-10 rounded-[2rem] bg-brand/85 blur-lg md:hidden" aria-hidden="true" />
          <div className="relative">
          <Eyebrow onDark>Brasil sin rodeos · Tu guía en español</Eyebrow>
          <Heading as="h1" id="hero-title" onDark className="mb-6">
            Tu viaje a Brasil{" "}
            <span className="text-gold">comienza aquí</span>
          </Heading>
          <p className="max-w-[490px] text-white/90 text-[17px] leading-relaxed mb-8">
            Descubre cuánto cuesta, dónde ir y cómo organizar cada detalle.
            Todo tu viaje, en un solo lugar.
          </p>
          <div className="flex flex-wrap gap-3">
            <PlannerLink href={createHref()} placement="home_hero" intent="create" className={buttonStyles.primary}>
              Crea tu viaje personalizado →
            </PlannerLink>
          </div>
          </div>
        </div>
      </div>

      {/* Wave divider — flipped vertically so cream waves eat into the green bottom edge */}
      <WaveDivider fill={waveFill} />

      {/* Form — negative bottom margin pulls the section bottom up to the card's midpoint,
          so green bg + image end exactly halfway behind the floating card */}
      {children && (
        <div className="relative z-10 max-w-[1440px] mx-auto px-[5%] pb-8 md:pb-0 md:-mb-[52px] md:top-[70px]">
          {children}
        </div>
      )}
    </section>
  );
}
