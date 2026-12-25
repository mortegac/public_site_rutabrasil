import type { ReactNode } from "react";
import Link from "@/components/ui/LocaleLink";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { LEGAL_LINKS } from "@/lib/legal-links";

export default function LegalPage({ title, updated = "14 de diciembre de 2026", children }: { title: string; updated?: string; children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="bg-cream text-ink">
        <article className="mx-auto max-w-[760px] px-6 pb-20 pt-[150px] leading-[1.8] [&_a]:text-teal [&_a]:underline [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:font-heading [&_h2]:!text-2xl [&_h2]:font-extrabold [&_li]:mb-2 [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6">
          <h1 className="mb-2 font-heading text-4xl font-extrabold leading-tight">{title}</h1>
          <p className="text-sm text-muted">Última actualización: {updated}</p>
          {children}
          <nav aria-label="Páginas legales" className="mt-12 flex flex-wrap gap-5 border-t border-sand pt-6 text-sm">
            {LEGAL_LINKS.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}
