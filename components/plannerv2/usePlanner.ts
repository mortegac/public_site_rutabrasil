"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { ApiError, emailLimitMessage, fetchDestinations, fetchPlaces, fetchRate, submitTrip } from "@/lib/plannerv2/api";
import { todayISO } from "@/lib/plannerv2/format";
import { generatePlan, toItineraryJson, totals, type Plan } from "@/lib/plannerv2/itinerary";
import { dialForCountry, isValidPhone } from "@/lib/plannerv2/phone";
import { clearDraft, loadDraft, saveDraft, type Draft } from "@/lib/plannerv2/storage";
import { CURRENCY_BY_COUNTRY, DEFAULT_PREFS, STEP, UNSURE, type Contact, type FieldErrors, type Prefs } from "@/lib/plannerv2/types";
import { stepForServerError, validateStep } from "@/lib/plannerv2/validate";
import { fetchPlannerRates } from "@/lib/plannerv3/api";
import { bridge } from "@/lib/tracking";
import { budgetOf } from "@/lib/plannerv2/budget";
import { useLoad } from "./useLoad";

const EMPTY_CONTACT: Contact = { email: "", name: "", dial: "", phone: "", consent: false, marketing: false };

/** Mensajes del backend pensados para el usuario; cualquier otro se sustituye por uno genérico. */
const SERVER_MESSAGE = /^(Nombre|Correo electrónico|Teléfono|Consentimiento|Destino|Días|Adultos|Niños|Itinerario|Verificación de seguridad|Solicitud|Datos):/;

function clientId(): string | undefined {
  try {
    const id = localStorage.getItem("rb-client-id") || crypto.randomUUID();
    localStorage.setItem("rb-client-id", id);
    return id;
  } catch {
    return undefined;
  }
}

/** Un borrador restaurado no puede saltarse un paso incompleto. */
function initialDraft(): Draft {
  const draft = loadDraft();
  const ctx = { today: todayISO() };
  let step = 0;
  while (step < Math.min(draft.step, STEP.preview) && !Object.keys(validateStep(step, draft.prefs, EMPTY_CONTACT, ctx)).length) step++;
  return { ...draft, step: draft.step > step && step === STEP.preview ? draft.step : step };
}

const destinationsLoader = () => fetchDestinations();
const ratesLoader = () => fetchPlannerRates();

export function usePlanner() {
  const [draft, setDraft] = useState(initialDraft);
  const [contact, setContact] = useState(EMPTY_CONTACT);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [token, setToken] = useState("");
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<{ tripId: string; plan: Plan } | null>(null);
  const [toast, setToast] = useState("");
  const request = useRef<{ id: string; signature: string } | null>(null);
  const busy = useRef(false);
  const { prefs, step } = draft;
  const today = todayISO();

  const destinations = useLoad("destinations", destinationsLoader);
  const places = useLoad(prefs.destinationId || null, fetchPlaces);
  const rate = useLoad(CURRENCY_BY_COUNTRY[prefs.origin] ?? null, fetchRate);
  const tariffs = useLoad("rates", ratesLoader);

  const plan = useMemo(() => {
    const days = Number(prefs.days);
    const travelers = Number(prefs.adults) + Number(prefs.children);
    if (!places.data || !Number.isInteger(days) || days < 1 || days > 30 || !(travelers >= 1)) return null;
    return generatePlan(places.data, {
      days, travelers, today, pace: prefs.pace, budget: prefs.budget, startDate: prefs.startDate,
      interests: prefs.interests.filter((i) => i !== UNSURE),
    });
  }, [places.data, prefs, today]);

  const budget = useMemo(() => budgetOf(prefs, plan, tariffs.data ?? null), [prefs, plan, tariffs.data]);

  const persist = (next: Draft) => {
    setDraft(next);
    saveDraft(next);
  };
  const go = (to: number) => {
    setErrors({});
    persist({ prefs, step: to });
  };
  const update = (patch: Partial<Prefs>) => {
    bridge("planner_started");
    setErrors({});
    persist({ prefs: { ...prefs, ...patch }, step });
  };
  /** Elegir destino guarda y avanza: ese paso no pide nada más. */
  const pick = (patch: Partial<Prefs>) => {
    bridge("destination_selected", patch.destinationName ? { destination: patch.destinationName } : {});
    setErrors({});
    persist({ prefs: { ...prefs, ...patch }, step: step + 1 });
  };
  const updateContact = (patch: Partial<Contact>) => {
    setErrors({});
    setContact((c) => ({ ...c, ...patch }));
  };
  const fullContact: Contact = { ...contact, dial: contact.dial || dialForCountry(prefs.origin) };

  const fail = (at: number, found: FieldErrors) => {
    persist({ prefs, step: at });
    setErrors(found);
  };

  const submit = async (currentPlan: Plan) => {
    const c = fullContact;
    // Mismo contenido → mismo requestId (reintento sin duplicar); si cambia, es otra solicitud.
    const signature = JSON.stringify([prefs, c]);
    if (request.current?.signature !== signature) request.current = { id: crypto.randomUUID(), signature };
    const r = rate.data;
    const dataJson = JSON.stringify({
      nombre: c.name.trim(), email: c.email.trim(), prefijo: c.dial, telefono: c.phone, phoneE164: c.dial + c.phone,
      marketing: c.marketing, consent: true, paisOrigen: prefs.origin, destino: prefs.destinationName,
      dias: Number(prefs.days), fechaInicio: prefs.startDate || undefined, adultos: Number(prefs.adults), ninos: Number(prefs.children),
      intereses: prefs.interests, ritmo: prefs.pace, nivelPresupuesto: prefs.budget, movilidad: prefs.mobility,
      presupuestoTotalBRL: totals(currentPlan).total,
      monedaCliente: r?.moneda, valorRealMoneda: r?.valorPorBRL, fechaTasa: r?.fechaActualizacion,
      itinerarioJson: toItineraryJson(currentPlan), clientId: clientId(),
    });
    busy.current = true;
    setSending(true);
    try {
      const { tripId, emailLimitReached } = await submitTrip(request.current.id, dataJson, token);
      clearDraft();
      setResult({ tripId, plan: currentPlan });
      setToast(emailLimitReached ? emailLimitMessage(c.email.trim()) : `Enviamos tu itinerario a ${c.email.trim()}`);
    } catch (error) {
      console.warn("plannerv2: envío fallido", error instanceof Error ? error.name : "");
      const message = error instanceof ApiError && SERVER_MESSAGE.test(error.message)
        ? error.message
        : "Envío: no pudimos guardar tu viaje. Revisa tu conexión y vuelve a intentarlo; no se duplicará.";
      const at = stepForServerError(message);
      const phoneKey = /^Teléfono/.test(message) ? "phone" : /^Consentimiento/.test(message) ? "consent" : "captcha";
      const key = ["origin", "destination", "days", "pace", "preview", "email", "name", phoneKey][at]!;
      fail(at, { [key]: message });
    } finally {
      busy.current = false;
      setSending(false);
    }
  };

  const next = () => {
    if (busy.current) return;
    const phoneIsValid = step === STEP.phone ? isValidPhone(fullContact.dial + fullContact.phone) : undefined;
    const found = validateStep(step, prefs, fullContact, { today, phoneIsValid });
    if (Object.keys(found).length) return setErrors(found);
    if (step === STEP.preview && !plan?.days.some((d) => d.items.length)) {
      return setErrors({ preview: "Vista previa: aún no hay actividades. Espera la carga, reintenta o elige otro destino." });
    }
    if (step < STEP.phone) return go(step + 1);
    // Antes de enviar se revisan todos los pasos (p. ej. tras recargar o volver atrás).
    for (let s = 0; s < STEP.phone; s++) {
      const earlier = validateStep(s, prefs, fullContact, { today });
      if (Object.keys(earlier).length) return fail(s, earlier);
    }
    if (!plan) return fail(STEP.preview, { preview: "Vista previa: los lugares no cargaron; reintenta antes de enviar." });
    if (!token) return setErrors({ captcha: "Verificación de seguridad: completa la casilla antes de generar tu viaje." });
    void submit(plan);
  };

  const reset = () => {
    clearDraft();
    request.current = null;
    setDraft({ prefs: DEFAULT_PREFS, step: 0 });
    setContact(EMPTY_CONTACT);
    setErrors({});
    setResult(null);
  };

  return {
    prefs, step, errors, today, plan, budget, tariffs, destinations, places, rate, sending, result, toast,
    contact: fullContact, update, pick, updateContact, setToken, next, reset,
    back: () => go(Math.max(0, step - 1)),
    notify: setToast,
    clearToast: useCallback(() => setToast(""), []),
  };
}
