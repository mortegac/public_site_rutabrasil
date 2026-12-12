"use client";

import { useRef, useState } from "react";
import { tripPath } from "@/lib/plannerv2/format";
import { createSharedTrip } from "@/lib/plannerv3/api";

const NO_LINK = "No pudimos crear el enlace. Revisa tu conexión y vuelve a intentarlo.";
const absolute = (tripId: string) => location.origin + tripPath(tripId);

/** `input` = copia pública sin datos personales; `savedId` = viaje guardado con ese mismo contenido. */
export function useShare(input: object | null, destination: string, savedId: string | undefined) {
  const [message, setMessage] = useState<{ text: string; link?: string }>({ text: "" });
  const links = useRef(new Map<string, Promise<string>>());

  const linkFor = (): Promise<string> => {
    if (savedId) return Promise.resolve(absolute(savedId));
    const key = JSON.stringify(input);
    let link = links.current.get(key);
    if (!link) {
      link = createSharedTrip(input!).then(absolute);
      links.current.set(key, link);
      link.catch(() => links.current.delete(key));
    }
    return link;
  };

  const copy = async () => {
    setMessage({ text: "Creando enlace…" });
    const link = linkFor();
    try {
      // ClipboardItem con promesa conserva el gesto del usuario mientras se crea el enlace.
      if (typeof ClipboardItem !== "undefined") {
        await navigator.clipboard.write([new ClipboardItem({ "text/plain": link.then((u) => new Blob([u], { type: "text/plain" })) })]);
      } else await navigator.clipboard.writeText(await link);
      setMessage({ text: "Enlace copiado." });
    } catch {
      link.then(
        (url) => setMessage({ text: "No pudimos copiar solos. Copia este enlace:", link: url }),
        () => setMessage({ text: NO_LINK }),
      );
    }
  };

  const whatsapp = async () => {
    // Se abre antes de esperar para evitar el bloqueo de ventanas; sin opener.
    const win = window.open("about:blank", "_blank");
    if (win) win.opener = null;
    setMessage({ text: "Creando enlace…" });
    try {
      const url = `https://wa.me/?text=${encodeURIComponent(`Mira mi viaje a ${destination}: ${await linkFor()}`)}`;
      if (win) {
        win.location.href = url;
        setMessage({ text: "Abrimos WhatsApp con el enlace de tu viaje." });
      } else setMessage({ text: "Tu navegador bloqueó la ventana. Abre WhatsApp desde aquí:", link: url });
    } catch {
      win?.close();
      setMessage({ text: NO_LINK });
    }
  };

  return { message, copy, whatsapp };
}
