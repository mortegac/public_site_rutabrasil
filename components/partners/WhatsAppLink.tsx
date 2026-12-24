"use client";

import { useEffect, useState, type ReactNode } from "react";
import { CONSENT_EVENT, refCode } from "@/lib/tracking";

/** WhatsApp con el código RB de la visita (solo con consentimiento de analítica). */
export default function WhatsAppLink({ phone, text, className, children }: { phone: string; text: string; className?: string; children: ReactNode }) {
  const [code, setCode] = useState<string | null>(null);
  useEffect(() => {
    // Al cambiar el consentimiento se descarta el código o se pide uno nuevo.
    const load = () => { setCode(null); void refCode().then(setCode); };
    load();
    window.addEventListener(CONSENT_EVENT, load);
    return () => window.removeEventListener(CONSENT_EVENT, load);
  }, []);
  const message = code ? `${text} (${code})` : text;
  return <a href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
}
