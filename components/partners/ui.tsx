import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { SITE_URL } from "@/lib/site";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const images = [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: title }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "es_419", siteName: "Ruta Brasil", url: `${SITE_URL}${path}`, title, description, images },
    twitter: { card: "summary_large_image", title, description, images: [`${SITE_URL}/og-image.jpg`] },
  };
}

export type Crumb = { name: string; path: string };
export type Faq = { q: string; a: string };
export type Step = { title: string; text: string; status?: string };

interface ShellProps {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  intro: string;
  service: { name: string; description: string };
  faqs: Faq[];
  actions: ReactNode;
  children: ReactNode;
}

/** Armazón común: navegación, portada, contenido, preguntas frecuentes y datos estructurados. */
export function Shell({ crumbs, eyebrow, title, intro, service, faqs, actions, children }: ShellProps) {
  const trail = [{ name: "Inicio", path: "/" }, ...crumbs];
  const url = `${SITE_URL}${crumbs[crumbs.length - 1]?.path ?? ""}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        ...service,
        url,
        areaServed: { "@type": "Country", name: "Brasil" },
        provider: { "@type": "Organization", name: "Ruta Brasil", url: SITE_URL },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE_URL}${c.path === "/" ? "" : c.path}` })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Navbar />
      <main className="bg-cream text-ink">
        <header className="bg-brand text-white [&_a:focus-visible]:outline-gold">
          <div className="mx-auto max-w-[1100px] px-[5%] pb-16 pt-[140px]">
            <nav aria-label="Ruta de navegación" className="mb-8 text-sm text-brand-light">
              <ol className="flex flex-wrap gap-x-2">
                {trail.map((c, i) => (
                  <li key={c.path} className="flex gap-2">
                    {i < trail.length - 1 ? (
                      <>
                        <Link href={c.path} className="underline underline-offset-4">{c.name}</Link>
                        <span aria-hidden="true">/</span>
                      </>
                    ) : (
                      <span aria-current="page">{c.name}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-gold">{eyebrow}</p>
            <h1 className="max-w-[760px] font-heading font-extrabold !text-[clamp(34px,5vw,56px)] !tracking-[-0.03em]">{title}</h1>
            <p className="max-w-[640px] text-lg text-brand-light">{intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
            <p className="mt-8 max-w-[680px] border-l-4 border-gold pl-4 text-sm text-brand-light">
              Programa en preparación: el portal, los enlaces de seguimiento, los pagos y las comisiones todavía no están operativos. Hoy recibimos solicitudes, sin ningún cobro.
            </p>
          </div>
        </header>
        <div className="mx-auto flex max-w-[1100px] flex-col gap-16 px-[5%] py-16">
          {children}
          <Section id="preguntas" title="Preguntas frecuentes">
            <div className="max-w-[760px] divide-y divide-sand-dark border-y border-sand-dark">
              {faqs.map((f) => (
                <details key={f.q} className="group py-4">
                  <summary className="cursor-pointer font-bold">{f.q}</summary>
                  <p className="mt-2 text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </Section>
        </div>
      </main>
      <Footer />
    </>
  );
}

export function Section({ id, title, lead, children }: { id: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-28">
      <h2 id={`${id}-titulo`} className="font-heading font-extrabold !text-[clamp(24px,3vw,32px)] !tracking-[-0.02em]">{title}</h2>
      {lead && <p className="mb-6 max-w-[720px] text-muted">{lead}</p>}
      {children}
    </section>
  );
}

export const primaryCta = "inline-block rounded-full bg-gold px-7 py-3 font-bold text-brand transition hover:brightness-95";
export const secondaryCta = "inline-block rounded-full border border-current px-7 py-3 font-bold transition hover:underline";

export function CardGrid({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((c) => (
        <li key={c.title} className="rounded-xl border border-sand-dark bg-white p-6">
          <h3 className="font-heading font-bold !mb-2 !text-lg">{c.title}</h3>
          <p className="text-sm text-muted">{c.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** Recorrido numerado en vertical, con flecha hacia abajo entre pasos. */
export function Journey({ steps, tone }: { steps: Step[]; tone: "brand" | "teal" }) {
  return (
    <ol className="max-w-[640px]">
      {steps.map((s, i) => (
        <li key={s.title} className="grid grid-cols-[48px_1fr] gap-x-4">
          <div className="flex flex-col items-center">
            <span aria-hidden="true" className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl font-bold text-white ${tone === "brand" ? "bg-brand" : "bg-teal"}`}>
              {i + 1}
            </span>
            {i < steps.length - 1 && (
              <svg viewBox="0 0 24 40" className="my-1 h-10 w-6 flex-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3v32m-7-7 7 7 7-7" />
              </svg>
            )}
          </div>
          <div className="pb-6 pt-1">
            <h3 className="font-heading font-bold !mb-1 !text-lg">{s.title}</h3>
            <p>{s.text}</p>
            {s.status && <p className="mt-1 text-xs font-bold uppercase tracking-wide text-muted">{s.status}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
