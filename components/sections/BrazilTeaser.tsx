"use client";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { useCallback, useEffect, useState, useRef } from "react";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import Eyebrow from "@/components/ui/Eyebrow";

const SLIDES = [
  { src: "/destinations/carnaval-rio.jpg", alt: "Carnaval de Río de Janeiro", label: "Río de Janeiro" },
  { src: "/destinations/jericoacoara.jpg", alt: "Jericoacoara, Ceará", label: "Jericoacoara" },
  { src: "/destinations/lencois-maranhenses.jpg", alt: "Lençóis Maranhenses", label: "Lençóis Maranhenses" },
  { src: "/destinations/fernando-de-noronha.jpg", alt: "Fernando de Noronha", label: "Fernando de Noronha" },
  { src: "/destinations/pantanal.jpg", alt: "Pantanal, Mato Grosso", label: "Pantanal" },
];

export default function BrazilTeaser() {
  const autoplayRef = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [autoplayRef.current]);
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const togglePlay = useCallback(() => {
    if (!emblaApi) return;
    if (isPlaying) {
      autoplayRef.current.stop();
      setIsPlaying(false);
    } else {
      autoplayRef.current.play();
      setIsPlaying(true);
    }
  }, [emblaApi, isPlaying]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  return (
    <section
      className="max-w-[1440px] mx-auto px-[5%] py-20"
      aria-label="Brasil más allá del folleto"
    >
      {/* Text — centrado arriba como RiaMoney */}
      <div className="text-center mb-10">
        <Eyebrow>Brasil más allá del folleto</Eyebrow>
        <Heading as="h2" className="mt-2 max-w-2xl mx-auto">
          El viaje comienza mucho antes del avión.
        </Heading>
        <p className="text-muted mt-5 leading-relaxed max-w-xl mx-auto">
          Conoce las mareas, las distancias, la temporada y la logística de cada
          región. No necesitas verlo todo en un solo viaje: necesitas una ruta
          que tenga sentido para ti.
        </p>
      </div>

      {/* Embla Carousel — full-width dentro del max-width */}
      <div className="relative overflow-hidden rounded-2xl" ref={emblaRef}>
        <div className="flex">
          {SLIDES.map((slide) => (
            <div
              key={slide.src}
              className="relative flex-none w-full"
              style={{ height: "clamp(320px, 50vw, 580px)" }}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1440px) 90vw, 1296px"
                loading="lazy"
              />
              {/* label overlay */}
              <span className="absolute bottom-5 left-6 bg-black/40 backdrop-blur-sm text-white text-sm font-semibold px-3 py-1.5 rounded-full">
                {slide.label}
              </span>
            </div>
          ))}
        </div>

        {/* Pause / Play button — top right, como RiaMoney */}
        <button
          onClick={togglePlay}
          aria-label={isPlaying ? "Pausar carrusel" : "Reproducir carrusel"}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-sm"
        >
          {isPlaying ? (
            /* pause icon */
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <rect x="2" y="1" width="4" height="12" rx="1" fill="#064E3B" />
              <rect x="8" y="1" width="4" height="12" rx="1" fill="#064E3B" />
            </svg>
          ) : (
            /* play icon */
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M3 1.5L12 7L3 12.5V1.5Z" fill="#064E3B" />
            </svg>
          )}
        </button>

        {/* Dot indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => emblaApi?.scrollTo(i)}
              aria-label={`Ir a imagen ${i + 1}`}
              className={`w-2 h-2 rounded-full transition-all ${
                i === selectedIndex ? "bg-white w-5" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-8 text-center">
        <Button href="#rutas" variant="primary">
          Encuentra tu itinerario →
        </Button>
      </div>
    </section>
  );
}
