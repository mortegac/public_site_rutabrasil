"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "@/components/ui/LocaleLink";
import { usePathname } from "next/navigation";
import GeoBanner from "./GeoBanner";
import { geoCountry, readLocaleCookie, saveLocaleCookie } from "@/lib/localeClient";
import { homeFor, localeByPath, localeBySlug, localHref, LOCALES, stripLocale } from "@/lib/locales";
import CountryList from "@/components/ui/CountryList";
import PlannerLink from "@/components/planner/PlannerLink";
import { myTripHref } from "@/lib/plannerLinks";
import { countryEmoji, countryName } from "@/lib/countries";

const NAV_LINKS = [
  { label: "Destinos",       href: "/#destinos" },
  { label: "Herramientas",   href: "/planner#herramientas" },
  // "Guías" (/#guias) oculto con la sección RutaPass hasta desarrollarla (roadmap)
  { label: "Vivir en Brasil",href: "/vivir-en-brasil" },
  { label: "Blog",           href: "/blog" },
];

// Por ahora solo español; se agregan idiomas cuando el sitio esté traducido.
const LANGS: Record<string, string> = { es: "Español" };
// El selector ofrece solo los países con portada propia.
const SUPPORTED = LOCALES.map((l) => l.country).sort((a, b) => countryName(a, "es").localeCompare(countryName(b, "es"), "es"));
type View = "main" | "languages" | "countries";

// Sin país con portada (visita de otro país): globo de línea en vez de una bandera ajena.
const Globe = () => (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand">
    <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.5 5.7 3.5 9S14.500 18.300 12 21c-2.500-2.700-3.500-5.700-3.500-9S9.500 5.700 12 3z" />
  </svg>
);

export default function Navbar() {
  const [lang, setLang] = useState("es");
  const [chosen, setCountry] = useState("");
  // En la portada de un país la bandera es la de ese país.
  const country = localeByPath(usePathname())?.country ?? chosen;
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<View>("main");
  const [mobileOpen, setMobileOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const l = localStorage.getItem("rb-nav-language");
      const c = localStorage.getItem("rb-country");
      if (l && LANGS[l]) setLang(l);
      const known = localeBySlug(readLocaleCookie() ?? "")?.country ?? c;
      if (known && SUPPORTED.includes(known)) setCountry(known);
      else void geoCountry().then((g) => { if (SUPPORTED.includes(g)) setCountry(g); });
    } catch {}
  }, []);

  useEffect(() => {
    if (!open) { setView("main"); }
  }, [open]);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  function selectLang(l: string) {
    setLang(l);
    try { localStorage.setItem("rb-nav-language", l); } catch {}
    setView("main");
  }

  function selectCountry(c: string) {
    setCountry(c);
    try { localStorage.setItem("rb-country", c); } catch {}
    setView("main");
    // La elección se recuerda y lleva a la portada del país.
    const home = homeFor(c);
    saveLocaleCookie(home === "/" ? "es" : home.slice(1));
    // Se queda en la misma página, en la versión del país.
    const target = localHref(stripLocale(window.location.pathname), home);
    if (window.location.pathname !== target) window.location.assign(target + window.location.search + window.location.hash);
  }


  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40"
          style={{ background: "#09291e40", backdropFilter: "blur(5px)" }}
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <header className="fixed top-0 left-0 right-0 z-50 px-[5%] py-3 pointer-events-none">
        <GeoBanner />
        <nav
          className="max-w-[1440px] mx-auto flex items-center justify-between gap-4 bg-white rounded-full px-5 py-3 shadow-[0_2px_24px_#09291e18] pointer-events-auto"
          aria-label="Navegación principal"
        >
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-2 font-heading font-extrabold text-[20px] text-brand whitespace-nowrap"
            aria-label="rutabrasil.co — inicio"
          >
            <Image
              src="/logo.png"
              alt="Tucán y ruta aérea"
              width={42}
              height={34}
              className="object-contain"
              priority
            />
            <span>rutabrasil<b className="text-gold">.co</b></span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex gap-6 text-[14px] font-semibold list-none m-0 p-0">
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="text-ink hover:text-brand transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-3 ml-auto md:ml-0">
            {/* Flag / locale button */}
            <div className="relative" ref={panelRef}>
              <button
                className="w-[42px] h-[42px] border border-[#c7d3c9] rounded-full bg-white grid place-items-center text-[22px] cursor-pointer hover:border-brand transition-colors"
                aria-label={country ? `Preferencias regionales: ${countryName(country, lang)}` : "Preferencias regionales: elige tu país"}
                aria-expanded={open}
                aria-controls="rb-locale"
                onClick={() => setOpen(!open)}
              >
                {country ? countryEmoji(country) : <Globe />}
              </button>

              {/* Locale panel */}
              {open && (
                <div
                  id="rb-locale"
                  role="dialog"
                  aria-label="Preferencias de idioma"
                  className="absolute right-0 top-[calc(100%+8px)] w-[300px] bg-[#fffdf8] rounded-[28px] p-5 shadow-[0_18px_50px_#032b2838] z-50 animate-[rb-in_.2s_ease-out]"
                  style={{ animation: "rb-in .2s ease-out" }}
                >
                  {view === "main" && (
                    <>
                      <Row
                        label="Idioma"
                        value={LANGS[lang]}
                        onClick={() => setView("languages")}
                      />
                      <Row
                        label="País"
                        value={country ? `${countryEmoji(country)} ${countryName(country, lang)}` : "Elige tu país"}
                        onClick={() => setView("countries")}
                      />
                    </>
                  )}

                  {view === "languages" && (
                    <>
                      <BackBtn onClick={() => setView("main")} label="Idioma" />
                      {Object.entries(LANGS).map(([code, label]) => (
                        <button
                          key={code}
                          onClick={() => selectLang(code)}
                          className="w-full text-left px-3 py-3 rounded-xl flex items-center justify-between hover:bg-[#eaf3ec] transition-colors text-sm font-medium text-ink"
                          aria-pressed={code === lang}
                        >
                          <span>{label}</span>
                          {code === lang && <span className="text-teal font-bold">✓</span>}
                        </button>
                      ))}
                    </>
                  )}

                  {view === "countries" && (
                    <>
                      <BackBtn onClick={() => setView("main")} label="País" />
                      <CountryList country={country} lang={lang} onSelect={selectCountry} countries={SUPPORTED} />
                    </>
                  )}
                </div>
              )}
            </div>

            {/* CTA */}
            <PlannerLink
              href={myTripHref()}
              placement="header_my_trip"
              intent="resume"
              className="hidden sm:inline-flex items-center gap-1 bg-brand text-white font-bold text-[14px] px-5 py-[11px] rounded-full hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
            >
              Mi viaje →
            </PlannerLink>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 rounded-full border border-[#e2e6df] text-brand"
              aria-label="Abrir menú"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? "✕" : "☰"}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden mt-2 mx-4 bg-white rounded-2xl shadow-lg p-4 z-50 relative pointer-events-auto">
            <ul className="flex flex-col gap-1 text-[15px] font-semibold">
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="block px-4 py-3 rounded-xl text-ink hover:bg-[#eaf3ec] transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <PlannerLink
              href={myTripHref()}
              placement="header_my_trip"
              intent="resume"
              className="mt-3 flex items-center justify-center bg-brand text-white font-bold text-[14px] px-5 py-3 rounded-full hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
              onNavigate={() => setMobileOpen(false)}
            >
              Mi viaje →
            </PlannerLink>
          </div>
        )}
      </header>
    </>
  );
}

function Row({ label, value, onClick }: { label: string; value: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left px-3 py-3 rounded-xl border border-[#e0e9e3] mb-3 flex items-center justify-between hover:bg-[#eaf3ec] transition-colors"
    >
      <div>
        <small className="block text-[11px] text-[#65786e] mb-0.5">{label}</small>
        <span className="text-ink font-medium text-[15px]">{value}</span>
      </div>
      <span className="text-teal font-bold text-lg">›</span>
    </button>
  );
}

function BackBtn({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1 text-sm font-bold text-ink mb-3 px-1 py-1 hover:text-brand transition-colors"
    >
      <span>‹</span> {label}
    </button>
  );
}
