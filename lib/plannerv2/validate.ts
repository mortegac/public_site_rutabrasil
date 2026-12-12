import { ALL_COUNTRIES, STEP, type Contact, type FieldErrors, type Prefs } from "./types";

// Mismas reglas que el backend (rutabrasil-backend/.../planner-v2/validate.ts).
const NAME_RE = /^[\p{L}\p{M} .'-]{2,80}$/u;
const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[a-z]{2,}$/i;

const intIn = (v: string, min: number, max: number) => /^\d+$/.test(v) && Number(v) >= min && Number(v) <= max;

export interface ValidationContext {
  today: string;
  /** true/false según libphonenumber; undefined si la librería no cargó. */
  phoneIsValid?: boolean;
}

export function validateStep(step: number, p: Prefs, c: Contact, ctx: ValidationContext): FieldErrors {
  const e: FieldErrors = {};
  if (step === STEP.origin && !ALL_COUNTRIES.includes(p.origin)) {
    e.origin = "País de origen: elige tu país. Si no aparece, toca «Otro país».";
  }
  if (step === STEP.destination && !p.destinationId) {
    e.destination = "Destino: elige una tarjeta. Si no sabes cuál, usa «No sé todavía».";
  }
  if (step === STEP.group) {
    if (p.startDate && (!/^\d{4}-\d{2}-\d{2}$/.test(p.startDate) || p.startDate < ctx.today)) {
      e.startDate = "Fecha de inicio: elige hoy o una fecha futura, o deja el campo vacío.";
    }
    if (!intIn(p.days, 1, 30)) e.days = "Días: escribe un número entero entre 1 y 30.";
    if (!intIn(p.adults, 1, 20)) e.adults = "Adultos: escribe un número entero entre 1 y 20.";
    if (!intIn(p.children, 0, 20)) e.children = "Niños: escribe un número entre 0 y 20 (0 si no viajan niños).";
  }
  if (step === STEP.style) {
    if (!p.pace) e.pace = "Ritmo: elige una opción, o «No sé».";
    if (!p.interests.length) e.interests = "Intereses: marca al menos uno, o «No sé».";
    if (!p.budget) e.budget = "Presupuesto: elige un nivel, o «No sé».";
    if (!p.mobility) e.mobility = "Movilidad: elige cómo te moverás, o «No sé».";
  }
  if (step === STEP.email && !EMAIL_RE.test(c.email.trim())) {
    e.email = c.email.trim()
      ? "Correo electrónico: revisa el formato, por ejemplo persona@correo.com."
      : "Correo electrónico: está vacío; escribe tu correo, por ejemplo persona@correo.com.";
  }
  if (step === STEP.name && !NAME_RE.test(c.name.trim())) {
    e.name = "Nombre: escribe entre 2 y 80 letras, sin números ni símbolos.";
  }
  if (step === STEP.phone) {
    const full = c.dial + c.phone;
    if (!c.phone) e.phone = "Teléfono: está vacío; escribe tu número sin el código de país.";
    else if (!(ctx.phoneIsValid ?? /^\+[1-9]\d{7,14}$/.test(full))) {
      e.phone = `Teléfono: no es un número válido para ${c.dial}; revisa el país y la cantidad de dígitos.`;
    }
    if (!c.consent) e.consent = "Consentimiento: marca la primera casilla para guardar tus datos y recibir tu itinerario.";
  }
  return e;
}

/** Paso donde se muestra un error devuelto por el backend (mensajes "Campo: ..."). */
export function stepForServerError(message: string): number {
  if (/^Nombre/.test(message)) return STEP.name;
  if (/^Correo/.test(message)) return STEP.email;
  if (/^Destino/.test(message)) return STEP.destination;
  if (/^(Días|Adultos|Niños)/.test(message)) return STEP.group;
  if (/^Itinerario/.test(message)) return STEP.preview;
  return STEP.phone;
}
