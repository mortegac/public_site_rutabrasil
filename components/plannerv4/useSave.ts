"use client";

import { useRef, useState } from "react";
import { ApiError, registerInterest, submitTrip, type Rate } from "@/lib/plannerv2/api";
import { dialForCountry, isValidPhone } from "@/lib/plannerv2/phone";
import type { PlannerRate } from "@/lib/plannerv3/types";
import { sharedInput, track, tripDataJson } from "@/lib/plannerv4/payload";
import type { Trip } from "@/lib/plannerv4/types";

const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[a-z]{2,}$/i;
const NAME_RE = /^[\p{L}\p{M} .'-]{2,80}$/u;
const SERVER_MESSAGE = /^(Nombre|Correo electrónico|Teléfono|Consentimiento|Destino|Días|Adultos|Niños|Itinerario|Verificación de seguridad|Solicitud|Datos):/;

export type Step = 1 | 2 | 3;
export type SaveField = "email" | "name" | "phone" | "captcha" | "form";
export type Interest = "idle" | "sending" | "done" | "error";

export function useSave(trip: Trip | null, rate: PlannerRate | undefined, fx: Rate | null) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>(1);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [dial, setDial] = useState("");
  const [phone, setPhone] = useState("");
  const [marketing, setMarketing] = useState(false);
  const [token, setToken] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<{ field: SaveField; message: string } | null>(null);
  const [saved, setSaved] = useState<{ tripId: string; limited: boolean; email: string; share: string } | null>(null);
  const [guide, setInterest] = useState<{ tripId: string; status: Interest } | null>(null);
  const request = useRef<{ id: string; data: string } | null>(null);
  const wantsGuide = useRef(false);
  const busy = useRef(false);

  const shared = trip && rate ? sharedInput(trip, rate) : null;
  const share = shared ? JSON.stringify(shared) : "";
  const prefix = dial || dialForCountry(trip?.prefs.origin ?? "");

  const askGuide = async (tripId: string) => {
    setInterest({ tripId, status: "sending" });
    try {
      setInterest({ tripId, status: (await registerInterest(tripId)) ? "done" : "error" });
    } catch {
      setInterest({ tripId, status: "error" });
    }
  };

  const start = () => {
    setStep(1);
    setDone(false);
    setError(null);
    setOpen(true);
  };

  const close = () => {
    // Si ya se está guardando, el interés se registra igual al terminar.
    if (!busy.current) wantsGuide.current = false;
    setOpen(false);
  };

  /** Botón de RutaPass: registra el interés o pide guardar primero. */
  const wantGuide = () => {
    // Un viaje distinto al guardado se guarda antes (siempre es un viaje nuevo).
    if (saved && saved.share === share) return void askGuide(saved.tripId);
    wantsGuide.current = true;
    start();
  };

  const go = (next: Step) => {
    setError(null);
    setStep(next);
  };

  const next = () => {
    if (step === 1) {
      return EMAIL_RE.test(email.trim()) ? go(2)
        : setError({ field: "email", message: "Correo electrónico: escribe un correo válido, por ejemplo nombre@correo.com." });
    }
    if (step === 2) {
      return !name.trim() || NAME_RE.test(name.trim()) ? go(3)
        : setError({ field: "name", message: "Nombre: escribe entre 2 y 80 letras, sin números ni símbolos, o deja el campo vacío." });
    }
    void save();
  };

  const save = async () => {
    if (busy.current) return;
    setError(null);
    if (phone && !(isValidPhone(prefix + phone) ?? /^\+[1-9]\d{7,14}$/.test(prefix + phone))) {
      return setError({ field: "phone", message: `Teléfono: no es un número válido para ${prefix}; revisa el país y los dígitos, o deja el campo vacío.` });
    }
    if (!trip || !rate) return setError({ field: "form", message: "Itinerario: todavía no cargaron las tarifas; cierra esta ventana y reintenta la carga." });
    if (!token) return setError({ field: "captcha", message: "Verificación de seguridad: completa la casilla antes de guardar tu viaje." });
    const data = tripDataJson(trip, rate, { email, name, dial: prefix, phone, marketing }, fx);
    // Mismo contenido → mismo requestId (reintento sin duplicar); si cambia, es otro viaje.
    if (request.current?.data !== data) request.current = { id: crypto.randomUUID(), data };
    busy.current = true;
    setSending(true);
    try {
      const { tripId, emailLimitReached } = await submitTrip(request.current.id, data, token);
      setSaved({ tripId, limited: !!emailLimitReached, email: email.trim(), share });
      setDone(true);
      track("trip_saved", { marketing_opt_in: marketing });
      if (wantsGuide.current) void askGuide(tripId);
      wantsGuide.current = false;
    } catch (e) {
      const message = e instanceof ApiError && SERVER_MESSAGE.test(e.message)
        ? e.message
        : "Envío: no pudimos guardar tu viaje. Revisa tu conexión y vuelve a intentarlo; no se duplicará.";
      const field: SaveField = /^Correo/.test(message) ? "email" : /^Nombre/.test(message) ? "name"
        : /^Teléfono/.test(message) ? "phone" : /^Verificación/.test(message) ? "captcha" : "form";
      setStep(field === "email" ? 1 : field === "name" ? 2 : 3);
      setError({ field, message });
    } finally {
      // El token es de un solo uso.
      setToken("");
      setAttempt((n) => n + 1);
      busy.current = false;
      setSending(false);
    }
  };

  const clear = () => setError(null);

  return {
    open, start, close, step, go, next, done, sending, error, saved, shared,
    current: !!saved && saved.share === share,
    email, setEmail: (v: string) => { setEmail(v); clear(); },
    name, setName: (v: string) => { setName(v); clear(); },
    dial: prefix, phone,
    setPhoneField: (patch: { dial?: string; phone?: string }) => {
      if (patch.dial !== undefined) setDial(patch.dial);
      if (patch.phone !== undefined) setPhone(patch.phone);
      clear();
    },
    marketing, setMarketing, setToken, attempt,
    interest: guide && saved?.share === share && guide.tripId === saved.tripId ? guide.status : "idle", wantGuide, retryGuide: () => saved && void askGuide(saved.tripId),
  };
}

export type Save = ReturnType<typeof useSave>;
