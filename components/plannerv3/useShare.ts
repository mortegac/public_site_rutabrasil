"use client";

import { useRef, useState } from "react";
import { ApiError, submitTrip } from "@/lib/plannerv2/api";
import { tripPath } from "@/lib/plannerv2/format";
import { dialForCountry, isValidPhone } from "@/lib/plannerv2/phone";
import { track } from "@/lib/plannerv3/analytics";
import { createSharedTrip } from "@/lib/plannerv3/api";
import { sharedInput, tripDataJson, type TripContent } from "@/lib/plannerv3/payload";
import type { Planner } from "./usePlanner";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SERVER_MESSAGE = /^(Nombre|Correo electrónico|Teléfono|Consentimiento|Destino|Días|Adultos|Niños|Itinerario|Verificación de seguridad|Solicitud|Datos):/;
const PHONE_WA = "Escribe un teléfono con código de país, por ejemplo +56 9 1234 5678, o usa Copiar enlace.";

export type SaveField = "email" | "phone" | "captcha" | "form";
export interface ShareMessage {
  text: string;
  link?: string;
}

const absolute = (tripId: string) => location.origin + tripPath(tripId);

export function useShare(p: Planner) {
  const [email, setEmail] = useState("");
  const [marketing, setMarketing] = useState(false);
  const [dial, setDial] = useState("");
  const [phone, setPhone] = useState("");
  const [token, setToken] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<{ field: SaveField; message: string } | null>(null);
  const [saved, setSaved] = useState<{ tripId: string; limited: boolean; email: string; key: string; share: string } | null>(null);
  const [reopened, setReopened] = useState(false);
  const [message, setMessage] = useState<ShareMessage>({ text: "" });
  const request = useRef<{ id: string; data: string } | null>(null);
  const links = useRef(new Map<string, Promise<string>>());
  const busy = useRef(false);

  const content: TripContent | null = p.days && p.rate && p.destination
    ? { settings: p.settings, days: p.days, rate: p.rate, destination: p.destination.nombre, origin: p.origin }
    : null;
  const shareKey = content ? JSON.stringify(sharedInput(content)) : "";
  const prefix = dial || dialForCountry(p.origin);
  const saveKey = JSON.stringify([shareKey, phone && prefix + phone]);
  const phoneOk = () => isValidPhone(prefix + phone) ?? /^\+[1-9]\d{7,14}$/.test(prefix + phone);

  const save = async () => {
    if (busy.current) return;
    setError(null);
    if (!EMAIL_RE.test(email.trim())) return setError({ field: "email", message: "Escribe un correo válido, por ejemplo nombre@correo.com" });
    if (phone && !phoneOk()) {
      return setError({ field: "phone", message: `Teléfono: no es un número válido para ${prefix}; revisa el país y los dígitos, o deja el campo vacío.` });
    }
    if (!content) return setError({ field: "form", message: "Itinerario: todavía no cargó; espera o reintenta la carga antes de guardar." });
    if (!token) return setError({ field: "captcha", message: "Verificación de seguridad: completa la casilla antes de guardar tu viaje." });
    const data = tripDataJson(content, { email, dial: prefix, phone, marketing }, p.fx.data ?? null);
    // Mismo contenido → mismo requestId (reintento sin duplicar); si cambia, es otro viaje.
    if (request.current?.data !== data) request.current = { id: crypto.randomUUID(), data };
    busy.current = true;
    setSending(true);
    try {
      const { tripId, emailLimitReached } = await submitTrip(request.current.id, data, token);
      setSaved({ tripId, limited: !!emailLimitReached, email: email.trim(), key: saveKey, share: shareKey });
      setReopened(false);
      track("save_completed", { marketing_opt_in: marketing });
    } catch (e) {
      const text = e instanceof ApiError && SERVER_MESSAGE.test(e.message)
        ? e.message
        : "Envío: no pudimos guardar tu viaje. Revisa tu conexión y vuelve a intentarlo; no se duplicará.";
      const field: SaveField = /^Correo/.test(text) ? "email" : /^Teléfono/.test(text) ? "phone" : /^Verificación/.test(text) ? "captcha" : "form";
      setError({ field, message: text });
    } finally {
      // El token es de un solo uso.
      setToken("");
      setAttempt((n) => n + 1);
      busy.current = false;
      setSending(false);
    }
  };

  /** Enlace /viaje del itinerario actual: el guardado, o una copia pública sin datos personales. */
  const linkFor = (): Promise<string> => {
    if (!content) return Promise.reject(new Error("sin itinerario"));
    if (saved?.share === shareKey) return Promise.resolve(absolute(saved.tripId));
    let link = links.current.get(shareKey);
    if (!link) {
      link = createSharedTrip(sharedInput(content)).then(absolute);
      links.current.set(shareKey, link);
      link.catch(() => links.current.delete(shareKey));
    }
    return link;
  };

  const NO_LINK = "No pudimos crear el enlace. Revisa tu conexión y vuelve a intentarlo.";

  const copy = async () => {
    track("share_clicked", { channel: "copy" });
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
    const digits = (prefix + phone).replace(/\D/g, "");
    if (!phone || digits.length < 8 || !phoneOk()) return setMessage({ text: PHONE_WA });
    track("share_clicked", { channel: "whatsapp" });
    // Se abre antes de esperar para evitar el bloqueo de ventanas; sin opener.
    const win = window.open("about:blank", "_blank");
    if (win) win.opener = null;
    setMessage({ text: "Creando enlace…" });
    try {
      const url = `https://wa.me/${digits}?text=${encodeURIComponent(`Mira nuestro viaje a ${p.destination?.nombre}: ${await linkFor()}`)}`;
      if (win) {
        win.location.href = url;
        setMessage({ text: "Abrimos WhatsApp con el enlace de tu viaje." });
      } else setMessage({ text: "Tu navegador bloqueó la ventana. Abre WhatsApp desde aquí:", link: url });
    } catch {
      win?.close();
      setMessage({ text: NO_LINK });
    }
  };

  return {
    email, setEmail, marketing, setMarketing, dial: prefix, phone, setToken, attempt, sending, error, message,
    saved, changed: !!saved && saved.key !== saveKey, reopened, reopen: () => setReopened(true),
    setPhoneField: (patch: { dial?: string; phone?: string }) => {
      if (patch.dial !== undefined) setDial(patch.dial);
      if (patch.phone !== undefined) setPhone(patch.phone);
      setError(null);
      setMessage({ text: "" });
    },
    ready: !!content, save, copy, whatsapp,
  };
}
