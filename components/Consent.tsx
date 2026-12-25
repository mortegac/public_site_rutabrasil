"use client";

// Banner de consentimiento, Meta Pixel (solo con marketing) y vistas de página.
import Link from "@/components/ui/LocaleLink";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { CONSENT_EVENT, getConsent, pageViewed, setConsent } from "@/lib/tracking";

const PREFS_EVENT = "rb-consent-open";

const subscribe = (notify: () => void) => {
  window.addEventListener(CONSENT_EVENT, notify);
  return () => window.removeEventListener(CONSENT_EVENT, notify);
};
const snapshot = () => JSON.stringify(getConsent());

export function ConsentPreferencesButton({ className }: { className?: string }) {
  return <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(PREFS_EVENT))}>Preferencias de cookies</button>;
}

const button = "rounded-full border border-brand px-5 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export default function Consent({ pixelId }: { pixelId: string }) {
  const pathname = usePathname();
  // En el servidor no se sabe la elección: ni banner ni píxel.
  const raw = useSyncExternalStore(subscribe, snapshot, () => undefined);
  const consent = raw ? (JSON.parse(raw) as ReturnType<typeof getConsent>) : null;
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState({ analytics: false, marketing: false });
  const analytics = !!consent?.analytics;

  useEffect(() => {
    if (analytics) pageViewed(pathname);
  }, [pathname, analytics]);

  useEffect(() => {
    const show = () => { setChoice(getConsent() ?? { analytics: false, marketing: false }); setOpen(true); };
    window.addEventListener(PREFS_EVENT, show);
    return () => window.removeEventListener(PREFS_EVENT, show);
  }, []);

  const save = (analyticsOk: boolean, marketingOk: boolean) => {
    const hadPixel = !!getConsent()?.marketing;
    setConsent({ analytics: analyticsOk, marketing: marketingOk });
    setOpen(false);
    // El píxel ya cargado no se puede retirar sin recargar.
    if (hadPixel && !marketingOk) window.location.reload();
  };

  return (
    <>
      {consent?.marketing && (
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`,
          }}
        />
      )}
      {(open || raw === "null") && (
        <div role="dialog" aria-labelledby="rb-consent-title" className="fixed inset-x-3 bottom-3 z-[90] mx-auto max-w-[640px] rounded-2xl border border-sand bg-cream p-5 text-ink shadow-2xl">
          <h2 id="rb-consent-title" className="mb-1 font-heading !text-lg font-extrabold">Tu privacidad</h2>
          <p className="mb-3 text-sm text-muted">
            Usamos almacenamiento necesario para que el sitio funcione. Con tu permiso, también medimos las visitas y mostramos publicidad. Lee la <Link href="/cookies" className="text-teal underline">página de cookies</Link>.
          </p>
          <div className="mb-3 flex flex-wrap gap-5 text-sm">
            <label className="flex items-center gap-2"><input type="checkbox" checked={choice.analytics} onChange={(e) => setChoice({ ...choice, analytics: e.target.checked })} /> Analítica</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={choice.marketing} onChange={(e) => setChoice({ ...choice, marketing: e.target.checked })} /> Marketing</label>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={`${button} bg-brand text-white`} onClick={() => save(true, true)}>Aceptar todo</button>
            <button type="button" className={`${button} bg-brand text-white`} onClick={() => save(false, false)}>Rechazar</button>
            <button type="button" className={button} onClick={() => save(choice.analytics, choice.marketing)}>Guardar elección</button>
          </div>
        </div>
      )}
    </>
  );
}
