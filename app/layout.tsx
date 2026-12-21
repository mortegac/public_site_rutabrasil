import type { Metadata } from "next";
import { Poppins, Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const GTM_ID = "GTM-KQXWRGKT";
const META_PIXEL_ID = "674052019415318";

/* ══════════════════════════════════════════════
   TIPOGRAFÍA DE MARCA (Manual de identidad)
   Poppins → titulares | Montserrat → cuerpo
══════════════════════════════════════════════ */
const poppins = Poppins({
  weight: ["400", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

const montserrat = Montserrat({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

/* ══════════════════════════════════════════════
   SEO + GEO + AEO METADATA
══════════════════════════════════════════════ */
const BASE_URL = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Ruta Brasil | Viaja, explora y vive Brasil sin rodeos",
    template: "%s | Ruta Brasil",
  },
  description:
    "Guía de viaje a Brasil en español: destinos, rutas, presupuestos reales y orientación para vivir en Brasil. Nordeste, Río, Florianópolis, Bonito, Amazonia.",
  keywords: [
    "viaje a brasil",
    "turismo brasil",
    "playas brasil",
    "nordeste brasil",
    "maragogi",
    "jericoacoara",
    "presupuesto brasil",
    "vivir en brasil",
    "guia brasil español",
  ],
  authors: [{ name: "Ruta Brasil" }],
  creator: "Ruta Brasil",
  publisher: "Ruta Brasil",
  category: "travel",

  // ── Open Graph ──
  openGraph: {
    type: "website",
    locale: "es_419",
    alternateLocale: ["es_ES", "es_MX", "es_AR"],
    url: BASE_URL,
    siteName: "Ruta Brasil",
    title: "Ruta Brasil | Brasil sin rodeos — guía en español",
    description:
      "Playas, rutas, presupuestos honestos y orientación para viajar, explorar o comenzar una nueva vida en Brasil.",
    images: [
      {
        url: `${BASE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Ruta Brasil — playas, rutas y vida en Brasil",
      },
    ],
  },

  // ── Twitter / X ──
  twitter: {
    card: "summary_large_image",
    title: "Ruta Brasil | Brasil sin rodeos",
    description: "Guía honesta de viaje y vida en Brasil en español.",
    images: [`${BASE_URL}/og-image.jpg`],
  },

  // ── Robots ──
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },

  // ── Canonical ──
  // Solo vale para la portada: cada página declara su propio canonical
  // (si lo heredara, todo el sitio se declararía duplicado de la portada).
  alternates: { canonical: "/" },
};

/* ══════════════════════════════════════════════
   JSON-LD — AEO (Answer Engine Optimization)
   TravelAgency + FAQPage + TouristDestination
══════════════════════════════════════════════ */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TravelAgency",
      "@id": `${BASE_URL}/#organization`,
      name: "Ruta Brasil",
      url: BASE_URL,
      description:
        "Guía de viaje a Brasil en español. Destinos, rutas, presupuestos reales e información para vivir en Brasil.",
      areaServed: {
        "@type": "Country",
        name: "Brasil",
        sameAs: "https://www.wikidata.org/wiki/Q155",
      },
      knowsAbout: [
        "Turismo en Brasil",
        "Playas del Nordeste de Brasil",
        "Presupuesto para viajar a Brasil",
        "Vivir en Brasil como extranjero",
      ],
      inLanguage: "es",
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "Ruta Brasil",
      description: "Brasil sin rodeos — guía en español",
      publisher: { "@id": `${BASE_URL}/#organization` },
      inLanguage: "es",
    },
    {
      "@type": "FAQPage",
      "@id": `${BASE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "¿Qué documentos necesito para viajar a Brasil?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Los ciudadanos de países de Mercosur (Argentina, Uruguay, Paraguay, Bolivia, Chile, etc.) pueden ingresar con DNI. El resto del mundo necesita pasaporte vigente. Algunos países requieren visa — verifica en el consulado brasileño de tu país.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cuánto cuesta viajar a Brasil por día?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Un viajero con presupuesto mochilero gasta entre R$150-250/día (USD 30-50). Un viaje en modo confort cuesta entre R$350-600/día (USD 70-120). En destinos premium como Fernando de Noronha el gasto puede superar R$1.000/día.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cuál es la mejor época para viajar al Nordeste de Brasil?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Para el Nordeste (Maragogi, Jericoacoara, Porto de Galinhas), la mejor época es de julio a diciembre: poco lluvia, viento constante para windsurf y aguas tranquilas. De enero a junio hay lluvias pero también menos turistas.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cómo usar Pix siendo extranjero en Brasil?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Para usar Pix desde el exterior necesitás una app como Wise, Belo o Prex que soporte transferencias en BRL. Alternativamente, podés llevar efectivo y cambiarlo en casas de cambio en Brasil o usar tarjetas internacionales que no cobren comisión.",
          },
        },
      ],
    },
  ],
};

/* ── GEO metadata tags ── */
const geoMeta = [
  { name: "geo.region", content: "BR" },
  { name: "geo.placename", content: "Brasil" },
  { name: "geo.position", content: "-14.235;-51.9253" },
  { name: "ICBM", content: "-14.235, -51.9253" },
  { name: "DC.title", content: "Ruta Brasil — Guía de viaje a Brasil en español" },
  { name: "DC.language", content: "es" },
];

interface LayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html
      lang="es"
      className={`${poppins.variable} ${montserrat.variable} h-full antialiased`}
    >
      <head>
        {/* GEO metadata for geographic SEO */}
        {geoMeta.map((m) => (
          <meta key={m.name} name={m.name} content={m.content} />
        ))}
        {/* JSON-LD structured data for AEO */}
        {/* JSON.stringify + replace protects against </script> injection in static LD+JSON */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {/* Google Tag Manager */}
        <Script
          id="gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
        {/* Meta (Facebook) Pixel */}
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {/* GTM noscript fallback */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* Meta Pixel noscript fallback */}
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
