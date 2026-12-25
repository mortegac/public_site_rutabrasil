// Portadas por país (/es-cl, /es-ar…). Datos verificados en las fuentes enlazadas; también las usa next.config.ts.
export interface Locale {
  slug: string;
  country: string;
  name: string;
  city: string;
  currency: string;
  documents: string;
  source: { label: string; url: string };
  /** Guía del blog con el detalle (menores, salud, consulados). */
  guide?: string;
}

export const LOCALES: Locale[] = [
  {
    slug: "es-cl", country: "CL", name: "Chile", city: "Santiago", currency: "CLP",
    documents: "Si eres ciudadano chileno, para hacer turismo no necesitas visa: viajas con tu cédula de identidad o tu pasaporte vigentes.",
    source: { label: "Consulado General de Brasil en Santiago", url: "https://www.gov.br/mre/pt-br/consulado-santiago/viajar-a-brasil" },
    guide: "requisitos-para-viajar-a-brasil-desde-chile",
  },
  {
    slug: "es-ar", country: "AR", name: "Argentina", city: "Buenos Aires", currency: "ARS",
    documents: "Si eres ciudadano argentino, para hacer turismo no necesitas visa: viajas con tu DNI o tu pasaporte vigentes, por hasta 90 días.",
    source: { label: "Consulado General de Brasil en Buenos Aires", url: "https://www.gov.br/mre/pt-br/consulado-buenos-aires/vistos-1/vivis/soy-ciudadano-argentino" },
    guide: "requisitos-para-viajar-a-brasil-desde-argentina",
  },
  {
    slug: "es-co", country: "CO", name: "Colombia", city: "Bogotá", currency: "COP",
    documents: "Si eres ciudadano colombiano, para hacer turismo no necesitas visa: viajas con tu pasaporte o tu cédula física, por hasta 90 días.",
    source: { label: "Embajada de Brasil en Bogotá", url: "https://www.gov.br/mre/pt-br/embaixada-bogota/consular/extranjeros/colombianos-a-brasil" },
    guide: "requisitos-para-viajar-a-brasil-desde-colombia",
  },
  {
    slug: "es-us", country: "US", name: "Estados Unidos", city: "Miami", currency: "USD",
    documents: "Si viajas con pasaporte de Estados Unidos, necesitas visa electrónica (e-Visa) desde el 10 de abril de 2025, también para turismo. Se pide en línea antes del viaje y permite estadías de hasta 90 días.",
    source: { label: "Consulado General de Brasil en Miami: e-Visa", url: "https://www.gov.br/mre/pt-br/consulado-miami/information-about-visas-in-english/electronic-visitor-visa-e-visa" },
  },
  {
    slug: "es-mx", country: "MX", name: "México", city: "Ciudad de México", currency: "MXN",
    documents: "Si eres ciudadano mexicano, para hacer turismo no necesitas visa por hasta 90 días, pero sí pasaporte vigente. Ten a mano tu boleto de salida y tus comprobantes.",
    source: { label: "Consulado General de Brasil en México", url: "https://www.gov.br/mre/pt-br/consulado-geral-do-brasil-mexico/servicios-para-extranjeros/visa-de-turismo-e-de-negocios-vivis" },
    guide: "requisitos-para-viajar-a-brasil-desde-mexico",
  },
];

/** Cookie con la elección de la persona: un slug de LOCALES o "es" (portada general). */
export const LOCALE_COOKIE = "rb_locale";

export const localeBySlug = (slug: string) => LOCALES.find((l) => l.slug === slug);
export const localeByCountry = (country: string) => LOCALES.find((l) => l.country === country);
export const localeByPath = (path: string) => localeBySlug(path.split("/")[1] ?? "");

/** Portada de un país; los países sin portada propia usan la general. */
export const homeFor = (country: string) => {
  const l = localeByCountry(country);
  return l ? `/${l.slug}` : "/";
};

/** Segmentos de app/[locale]: "es" es el sitio general y no se ve en la dirección. */
export const LOCALE_SEGMENTS = ["es", ...LOCALES.map((l) => l.slug)];
const SEGMENT = `(?:${LOCALE_SEGMENTS.join("|")})`;

/** La ruta sin su prefijo de locale: "/es-cl/blog" → "/blog". Empieza siempre con una sola barra: "//otro.com" saldría del sitio. */
export const stripLocale = (path: string) => path.replace(new RegExp(`^/${SEGMENT}(?=[/?#]|$)`), "").replace(/^[/\\]*/, "/");

/** Un enlace interno visto desde `pathname`: conserva el locale. Externos, anclas y archivos quedan igual. */
export function localHref(href: string, pathname: string) {
  const l = localeByPath(pathname);
  if (!l || !href.startsWith("/") || href.startsWith("//") || /^[^?#]*\.\w+([?#]|$)/.test(href) || localeByPath(href.split(/[?#]/)[0])) return href;
  return `/${l.slug}${href.replace(/^\/(?=[?#]|$)/, "")}`;
}

/** hreflang de una página (ruta sin prefijo) en todos los locales. */
export function pageLanguages(path: string): Record<string, string> {
  return {
    es: path,
    "x-default": path,
    ...Object.fromEntries(LOCALES.map((l) => [`es-${l.country}`, localHref(path, `/${l.slug}`)])),
  };
}

// Buscadores y vistas previas de redes ven la página que piden, sin redirección.
const BOTS = ".*([Bb]ot|BOT|[Cc]rawler|[Ss]pider|facebookexternalhit|WhatsApp|Lighthouse|Google-InspectionTool).*";

// Toda página sin prefijo; no los archivos, la API ni los viajes compartidos.
const PAGES = `/:path((?!(?:${LOCALE_SEGMENTS.join("|")}|api|_next|viaje)(?:/|$))[^.]+)`;

/** Redirecciones a la versión del país: primero la elección guardada; sin elección, el país de la IP (Vercel). */
export function localeRedirects() {
  const notBot = { type: "header" as const, key: "user-agent", value: BOTS };
  const rules = (source: string, suffix: string) => [
    ...LOCALES.map((l) => ({ source, permanent: false, destination: `/${l.slug}${suffix}`, has: [{ type: "cookie" as const, key: LOCALE_COOKIE, value: l.slug }], missing: [notBot] })),
    ...LOCALES.map((l) => ({
      source, permanent: false, destination: `/${l.slug}${suffix}`,
      has: [{ type: "header" as const, key: "x-vercel-ip-country", value: l.country }],
      missing: [notBot, { type: "cookie" as const, key: LOCALE_COOKIE }],
    })),
  ];
  return [...rules("/", ""), ...rules(PAGES, "/:path")];
}

/** Las direcciones sin prefijo sirven app/[locale] con "es". Van en afterFiles: los archivos tienen prioridad. */
export const localeRewrites = () => [
  { source: "/", destination: "/es" },
  { source: `/:path((?!${SEGMENT}(?:/|$)).*)`, destination: "/es/:path" },
];
