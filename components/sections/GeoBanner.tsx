"use client";

// Aviso cuando la portada que se está viendo es de otro país que el de la visita.
import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { countryEmoji } from "@/lib/countries";
import { geoCountry, LOCALE_EVENT, readLocaleCookie, saveLocaleCookie } from "@/lib/localeClient";
import { localeByCountry, localeByPath, type Locale, localHref, stripLocale } from "@/lib/locales";

const DISMISSED = "rb-geo-banner-closed";

export default function GeoBanner() {
  const pathname = usePathname();
  const current = localeByPath(pathname);
  const [local, setLocal] = useState<Locale>();
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    try { if (sessionStorage.getItem(DISMISSED)) return; } catch {}
    // Si la persona eligió esta portada, no se le insiste.
    if (!current || readLocaleCookie() === current.slug) return;
    void geoCountry().then((c) => setLocal(localeByCountry(c)));
  }, [current]);

  // Si la persona elige un país (aunque sea el que ve), el aviso ya no hace falta.
  useEffect(() => {
    const chosen = () => setClosed(true);
    window.addEventListener(LOCALE_EVENT, chosen);
    return () => window.removeEventListener(LOCALE_EVENT, chosen);
  }, []);

  // El aviso es fijo: baja la página lo que mide para no tapar el contenido.
  const push = useCallback((el: HTMLElement | null) => {
    if (!el) return;
    const sizes = new ResizeObserver(() => { document.body.style.paddingTop = `${el.offsetHeight}px`; });
    sizes.observe(el);
    return () => { sizes.disconnect(); document.body.style.paddingTop = ""; };
  }, []);

  if (closed || !current || !local || local.slug === current.slug) return null;

  return (
    <aside ref={push} aria-label="Sitio de tu país" className="pointer-events-auto -mx-[5.6%] -mt-3 mb-3 flex items-center justify-center gap-4 bg-[#160c05] px-4 py-2 text-center text-sm text-white">
      <div>
        <p className="m-0">Estás en el sitio web de {current.name}.</p>
        <p className="m-0 mt-1 font-bold">
          <span aria-hidden="true" className="mr-2">{countryEmoji(local.country)}</span>
          <a href={localHref(stripLocale(pathname), `/${local.slug}`)} onClick={() => saveLocaleCookie(local.slug)} className="underline underline-offset-4">
            Cambia para ver lo que ofrecemos en el sitio web de {local.name}.
          </a>
        </p>
      </div>
      <button type="button" aria-label="Cerrar aviso" className="shrink-0 p-2"
        onClick={() => { setClosed(true); try { sessionStorage.setItem(DISMISSED, "1"); } catch {} }}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
    </aside>
  );
}
