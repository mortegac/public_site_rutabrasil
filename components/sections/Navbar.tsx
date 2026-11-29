"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Destinos",       href: "/#destinos" },
  { label: "Herramientas",   href: "/#herramientas" },
  { label: "Guías",          href: "/#guias" },
  { label: "Vivir en Brasil",href: "/#vivir-en-brasil" },
  { label: "Blog",           href: "/blog" },
];

const LANGS: Record<string, string> = { es: "Español", pt: "Português", en: "English" };
const COUNTRIES = "AR AU AT BE BO BR CA CL CN CO CR CU CZ DK DO EC EG SV FI FR DE GR GT HN HU IN ID IE IL IT JP KR MX NL NZ NI NO PA PY PE PH PL PT PR RO RU SA ZA ES SE CH TW TH TR UA AE GB US UY VE VN".split(" ");

function countryEmoji(code: string) {
  return String.fromCodePoint(...[...code].map((x) => 127397 + x.charCodeAt(0)));
}

function countryName(code: string, lang: string) {
  try {
    return new Intl.DisplayNames([lang], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}

type View = "main" | "languages" | "countries";

export default function Navbar() {
  const [lang, setLang] = useState("es");
  const [country, setCountry] = useState("CL");
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<View>("main");
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const l = localStorage.getItem("rb-nav-language");
      const c = localStorage.getItem("rb-country");
      if (l && LANGS[l]) setLang(l);
      if (c && COUNTRIES.includes(c)) setCountry(c);
    } catch {}
  }, []);

  useEffect(() => {
    if (!open) { setView("main"); setSearch(""); }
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
  }

  const filteredCountries = COUNTRIES.filter((c) =>
    countryName(c, lang).toLowerCase().includes(search.toLowerCase())
  );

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
                aria-label={`Preferencias regionales: ${countryName(country, lang)}`}
                aria-expanded={open}
                aria-controls="rb-locale"
                onClick={() => setOpen(!open)}
              >
                {countryEmoji(country)}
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
                        value={`${countryEmoji(country)} ${countryName(country, lang)}`}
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
                      <input
                        type="search"
                        placeholder="Buscar país…"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full border border-[#c8d4c0] rounded-xl px-3 py-2 text-sm mb-2 focus:outline-none focus:ring-2 focus:ring-teal bg-white"
                        autoFocus
                      />
                      <div className="max-h-[220px] overflow-y-auto space-y-0.5">
                        {filteredCountries.map((c) => (
                          <button
                            key={c}
                            onClick={() => selectCountry(c)}
                            className="w-full text-left px-3 py-2 rounded-xl flex items-center gap-3 hover:bg-[#eaf3ec] transition-colors text-sm text-ink"
                            aria-pressed={c === country}
                          >
                            <span>{countryEmoji(c)}</span>
                            <span>{countryName(c, lang)}</span>
                            {c === country && <span className="ml-auto text-teal font-bold">✓</span>}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* CTA */}
            <Link
              href="#mi-viaje"
              className="hidden sm:inline-flex items-center gap-1 bg-brand text-white font-bold text-[14px] px-5 py-[11px] rounded-full hover:opacity-90 transition-opacity"
            >
              Mi viaje →
            </Link>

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
            <Link
              href="#mi-viaje"
              className="mt-3 flex items-center justify-center bg-brand text-white font-bold text-[14px] px-5 py-3 rounded-full hover:opacity-90 transition-opacity"
              onClick={() => setMobileOpen(false)}
            >
              Mi viaje →
            </Link>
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
