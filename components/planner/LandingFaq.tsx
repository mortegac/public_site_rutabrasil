import Link from "@/components/ui/LocaleLink";
import { FAQS } from "./landingContent";

/** Acordeón accesible sin JS (details/summary) con icono +/−. */
export default function LandingFaq() {
  return (
    <div className="flex flex-col gap-3">
      {FAQS.map((f) => (
        <details key={f.q} className="group rounded-2xl border border-gray-100 bg-white open:shadow-sm">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 font-heading font-bold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal [&::-webkit-details-marker]:hidden">
            <span>{f.q}</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="shrink-0 text-teal" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="M12 5v14" className="group-open:hidden" />
            </svg>
          </summary>
          <p className="px-5 pb-5 text-sm leading-relaxed text-muted">
            {f.a}
            {f.q.startsWith("¿Qué destinos") && <> <Link href="/destinos" className="font-semibold text-teal underline">Ver guía de destinos</Link>.</>}
            {f.q.startsWith("¿Cómo contacto") && <> <Link href="/aviso-de-privacidad" className="font-semibold text-teal underline">Aviso de privacidad</Link>.</>}
          </p>
        </details>
      ))}
    </div>
  );
}
