import type { Rate } from "../plannerv2/api";
import { budgetOf, groupCost } from "./itinerary";
import { INTERESTS, PACES, type Days, type PlannerRate, type Settings } from "./types";

export interface TripContent {
  settings: Settings;
  days: Days;
  rate: PlannerRate;
  destination: string;
  origin: string;
}

const itineraryJson = ({ days, settings }: TripContent) =>
  JSON.stringify(days.map((items, i) => ({
    dia: i + 1,
    tema: items[0]?.name ?? "",
    actividades: items.map((a) => ({ title: a.name, time: a.time, cost: groupCost(a.cost, settings), note: a.note })),
  })));

function common(t: TripContent) {
  const { settings: s, rate } = t;
  return {
    paisOrigen: t.origin, destino: t.destination, dias: s.days, adultos: s.adults, ninos: s.kids,
    ritmo: PACES[s.pace].name, nivelPresupuesto: rate.nombre,
    hotelNoche: rate.alojamientoHabNoche, comidaDia: rate.comidaPpDia, transporteDia: rate.transportePpDia,
    imprevistosPct: Math.round(rate.imprevistosPct * 100),
    presupuestoTotalBRL: Math.round(budgetOf(t.days, s, rate).total * 100) / 100,
    itinerarioJson: itineraryJson(t),
  };
}

const interestLabels = (s: Settings) => INTERESTS.filter(([k]) => s.interests.includes(k)).map(([, label]) => label);

/** Copia pública sin datos personales (modelo SharedTrip). */
export const sharedInput = (t: TripContent) => ({
  ...common(t), interesesJson: JSON.stringify(interestLabels(t.settings)), source: "planner-web",
});

export interface Contact {
  email: string;
  dial: string;
  phone: string;
  marketing: boolean;
}

export const tripDataJson = (t: TripContent, c: Contact, fx: Rate | null) =>
  JSON.stringify({
    version: "3", nombre: "", email: c.email.trim(),
    prefijo: c.phone ? c.dial : "", telefono: c.phone, phoneE164: c.phone ? c.dial + c.phone : "",
    marketing: c.marketing, consent: true, ...common(t), intereses: interestLabels(t.settings),
    monedaCliente: fx?.moneda, valorRealMoneda: fx?.valorPorBRL, fechaTasa: fx?.fechaActualizacion,
  });
