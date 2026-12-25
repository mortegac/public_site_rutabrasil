import Image from "next/image";
import Link from "@/components/ui/LocaleLink";
import { ConsentPreferencesButton } from "@/components/Consent";
import { LEGAL_LINKS } from "@/lib/legal-links";

const COLS = [
  {
    title: "Destinos",
    links: [
      { label: "Nordeste", href: "/#destinos" },
      { label: "Sudeste", href: "/#destinos" },
      { label: "Sul", href: "/#destinos" },
      { label: "Centro-Oeste", href: "/#destinos" },
      { label: "Amazonia", href: "/#destinos" },
      { label: "Todos los destinos", href: "/#destinos" },
    ],
  },
  {
    title: "La guía",
    links: [
      { label: "Rutas probadas", href: "/#rutas" },
      { label: "Presupuestos", href: "/#presupuesto" },
      { label: "Logística", href: "/#logistica" },
      { label: "Vivir en Brasil", href: "/#vivir-en-brasil" },
      { label: "Mapa interactivo", href: "https://www.google.com/maps/search/?api=1&query=Brasil", external: true },
    ],
  },
  {
    title: "Recursos",
    links: [
      { label: "Pix para extranjeros", href: "/#preguntas" },
      { label: "Cómo sacar el CPF", href: "/blog/como-sacar-el-cpf" },
      { label: "Apps esenciales", href: "/#preguntas" },
      { label: "Visas y residencia", href: "/#vivir-en-brasil" },
      { label: "Costo de vida", href: "/#vivir-en-brasil" },
      { label: "Registra tu negocio", href: "/business" },
      { label: "Programa de afiliados", href: "/partners/afiliados" },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      className="block"
      style={{ background: "#064E3B", color: "#F2E5C8", fontFamily: "Montserrat, Arial, sans-serif" }}
      role="contentinfo"
      aria-label="Pie de página"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-[76px] pb-[26px]">
        {/* Grid */}
        <div className="grid gap-10 md:gap-12 items-start mb-14 grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="flex flex-col items-start gap-3">
            <Link href="/" aria-label="rutabrasil.co, inicio">
              <Image
                src="/logo.png"
                alt="Tucán y ruta aérea de rutabrasil.co"
                width={180}
                height={144}
                className="object-contain object-left"
              />
            </Link>
            <Link
              href="/"
              className="font-heading font-bold text-[29px] leading-tight tracking-[-1.3px] text-white hover:opacity-90"
            >
              rutabrasil<span style={{ color: "#FFC928" }}>.co</span>
            </Link>
            <p className="text-sm leading-[1.8] max-w-[290px]" style={{ color: "#F2E5C8" }}>
              Tu guía real para viajar, explorar y vivir Brasil sin rodeos.
            </p>
          </div>

          {/* Link columns */}
          {COLS.map((col) => (
            <div key={col.title}>
              <h3
                className="font-semibold mb-4"
                style={{ fontSize: "13px", letterSpacing: "0.07em", textTransform: "uppercase", color: "#F2E5C8", opacity: 0.65 }}
              >
                {col.title}
              </h3>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm hover:text-white transition-colors"
                      style={{ color: "#F2E5C8" }}
                      {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex justify-between items-center gap-5 flex-wrap pt-6"
          style={{ borderTop: "1px solid #ffffff30", fontSize: "12px", color: "#F2E5C8" }}
        >
          <p className="m-0">
            © 2026 rutabrasil.co · Contenido editorial independiente · Información orientativa
          </p>
          <div className="flex items-center gap-5 flex-wrap">
            {LEGAL_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-white transition-colors">
                {l.label}
              </Link>
            ))}
            <ConsentPreferencesButton className="hover:text-white transition-colors" />
            <Link href="/sitemap" className="hover:text-white transition-colors">
              Mapa del sitio
            </Link>
            <span className="flex items-center gap-1">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" width={17} height={17}>
                <circle cx="12" cy="12" r="9" />
                <ellipse cx="12" cy="12" rx="4" ry="9" />
                <path d="M3 12h18" />
              </svg>
              Español
            </span>
            <Link
              href="#"
              className="font-bold hover:opacity-80 transition-opacity"
              style={{ color: "#FFC928" }}
            >
              Volver arriba ↑
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
