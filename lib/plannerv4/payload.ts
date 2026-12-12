import type { Rate } from "../plannerv2/api";
import { track as trackBase } from "../plannerv3/analytics";
import { INTERESTS, PACES, type PlannerRate } from "../plannerv3/types";
import { budget } from "./itinerary";
import type { Trip } from "./types";

/** Eventos de la sección 11. Nunca incluir datos personales. */
export const track = (event: string, props: Record<string, string | number | boolean> = {}) =>
  trackBase(event, { ...props, version: "4" });

const people = (t: Trip) => t.prefs.adults + t.prefs.kids;

const itineraryJson = (t: Trip) =>
  JSON.stringify(t.plan.days.map((items, i) => ({
    dia: i + 1,
    tema: items[0]?.name ?? "Tiempo libre",
    actividades: items.map((a) => ({
      title: a.name, time: a.time, note: a.note,
      cost: a.cost === null ? null : Math.round(a.cost * people(t) * 100) / 100,
    })),
  })));

function common(t: Trip, rate: PlannerRate) {
  const p = t.prefs;
  return {
    paisOrigen: p.origin, destino: t.destination, dias: p.days, adultos: p.adults, ninos: p.kids,
    ...(p.startDate && { fechaInicio: p.startDate }),
    ritmo: PACES[p.pace].name, nivelPresupuesto: rate.nombre,
    hotelNoche: rate.alojamientoHabNoche, comidaDia: rate.comidaPpDia, transporteDia: rate.transportePpDia,
    imprevistosPct: Math.round(rate.imprevistosPct * 100),
    presupuestoTotalBRL: budget(t.plan, people(t), rate).total,
    itinerarioJson: itineraryJson(t),
  };
}

const interestLabels = (t: Trip) => INTERESTS.filter(([k]) => t.prefs.interests.includes(k)).map(([, label]) => label);

/** Copia pública sin datos personales (modelo SharedTrip). */
export const sharedInput = (t: Trip, rate: PlannerRate) => ({
  ...common(t, rate), interesesJson: JSON.stringify(interestLabels(t)), source: "planner-web",
});

export interface Contact {
  email: string;
  name: string;
  dial: string;
  phone: string;
  marketing: boolean;
}

export const tripDataJson = (t: Trip, rate: PlannerRate, c: Contact, fx: Rate | null) =>
  JSON.stringify({
    version: "4", nombre: c.name.trim(), email: c.email.trim(),
    prefijo: c.phone ? c.dial : "", telefono: c.phone, phoneE164: c.phone ? c.dial + c.phone : "",
    marketing: c.marketing, consent: true, ...common(t, rate), intereses: interestLabels(t),
    movilidad: t.prefs.transport,
    monedaCliente: fx?.moneda, valorRealMoneda: fx?.valorPorBRL, fechaTasa: fx?.fechaActualizacion,
  });
