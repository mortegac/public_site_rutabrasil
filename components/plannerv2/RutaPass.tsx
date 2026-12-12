import { useState } from "react";
import { registerInterest } from "@/lib/plannerv2/api";
import { ErrorText, btnPrimary } from "./ui";

export default function RutaPass({ tripId }: { tripId: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const send = async () => {
    setStatus("sending");
    try {
      setStatus((await registerInterest(tripId)) ? "done" : "error");
    } catch {
      setStatus("error");
    }
  };
  return (
    <section className="mt-6 rounded-2xl bg-brand p-5 text-white">
      <p className="text-xs font-bold uppercase tracking-widest text-gold">RutaPass</p>
      <h2 className="mb-2! text-2xl! text-gold">Menos búsquedas. Más Brasil.</h2>
      <p className="text-brand-light">La guía completa de tu viaje.</p>
      <p className="my-2 font-heading text-xl font-bold">US$4,90 · Próximamente</p>
      <button type="button" className={btnPrimary} onClick={send} disabled={status === "sending" || status === "done"}>
        {status === "done" ? "Interés registrado" : status === "sending" ? "Registrando…" : "Me interesa la guía completa"}
      </button>
      {status === "error" && (
        <div className="mt-2 rounded-lg bg-white p-2">
          <ErrorText>Interés RutaPass: no pudimos registrarlo; espera unos segundos y vuelve a tocar el botón.</ErrorText>
        </div>
      )}
      <p className="mt-3 text-xs text-brand-light">No se realiza ningún cobro. Tu itinerario gratuito sigue disponible.</p>
    </section>
  );
}
