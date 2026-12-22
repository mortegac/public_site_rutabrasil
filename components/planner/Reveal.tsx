"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Aparece al entrar en pantalla (una sola vez). Sin dependencias; el CSS vive en globals.css. */
export default function Reveal({ children, delay = 0, as: Tag = "div", className = "" }: { children: ReactNode; delay?: number; as?: "div" | "li"; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Ya visible al cargar: no se toca (sin parpadeo). Bajo el pliegue: se oculta y se revela al llegar.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("rb-hide");
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); } }, { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // ponytail: Tag acotado a div|li; el ref se tipa como HTMLElement.
  return <Tag ref={ref as never} className={`rb-reveal ${className}`} style={{ ["--d" as string]: `${delay}ms` }}>{children}</Tag>;
}
