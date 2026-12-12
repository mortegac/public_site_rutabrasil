"use client";

import { useEffect, useRef, useState } from "react";
import { fetchRate } from "@/lib/plannerv2/api";
import { todayISO } from "@/lib/plannerv2/format";
import { fetchPlannerRates } from "@/lib/plannerv3/api";
import { fetchDestinationsV4, loadActivities, normalize } from "@/lib/plannerv4/catalog";
import { tripPrefs, validate, type Errors } from "@/lib/plannerv4/form";
import { generate, moveItem, removeItem, replaceItem, toggleLock } from "@/lib/plannerv4/itinerary";
import { track } from "@/lib/plannerv4/payload";
import { DEFAULT_PREFS, type Plan, type Prefs, type Trip } from "@/lib/plannerv4/types";
import { useLoad } from "../plannerv2/useLoad";

const destinationsLoader = () => fetchDestinationsV4();
const ratesLoader = () => fetchPlannerRates();
const HISTORY_MAX = 30;

export type Generation = "idle" | "loading" | "error";

export function usePlanner() {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);
  const [errors, setErrors] = useState<Errors>({});
  const [trip, setTrip] = useState<Trip | null>(null);
  const [history, setHistory] = useState<Trip[]>([]);
  const [generation, setGeneration] = useState<Generation>("idle");
  const [notice, setNotice] = useState("");
  const run = useRef(0);
  const started = useRef(false);
  const viewed = useRef(false);
  // Último viaje: el catálogo tarda en cargar y mientras tanto se puede seguir editando.
  const latest = useRef<Trip | null>(null);
  useEffect(() => { latest.current = trip; }, [trip]);

  const destinations = useLoad("destinations", destinationsLoader);
  const rates = useLoad("rates", ratesLoader);
  const fx = useLoad(prefs.currency === "BRL" ? null : prefs.currency, fetchRate);
  const rate = rates.data?.find((r) => r.id === trip?.prefs.level);

  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    track("planner_viewed");
  }, []);

  const update = (patch: Partial<Prefs>) => {
    if (!started.current) {
      started.current = true;
      track("planner_started");
    }
    if (patch.destId && patch.destId !== prefs.destId) {
      const name = destinations.data?.find((d) => d.id === patch.destId)?.nombre ?? "";
      track("destination_selected", { destination: name });
    }
    setPrefs((p) => ({ ...p, ...patch }));
    setErrors({});
  };

  /** Texto del buscador: solo cuenta como destino si coincide con uno de la API. */
  const search = (text: string) => {
    const match = destinations.data?.find((d) => normalize(d.nombre) === normalize(text));
    update({ destText: match?.nombre ?? text, destId: match?.id ?? "", ...(match && { unsure: false }) });
  };

  const commit = (next: Trip) => {
    const current = latest.current;
    if (current) setHistory((h) => [...h, current].slice(-HISTORY_MAX));
    latest.current = next;
    setTrip(next);
  };

  const submit = async (): Promise<Errors> => {
    const found = validate(prefs, todayISO());
    setErrors(found);
    const destination = destinations.data?.find((d) => d.id === prefs.destId);
    if (Object.keys(found).length || !destination) return found;
    const id = ++run.current;
    setGeneration("loading");
    setNotice("");
    try {
      const catalog = await loadActivities(destination.id, prefs.startDate || todayISO());
      if (id !== run.current) return found;
      const settings = tripPrefs(prefs);
      const current = latest.current;
      const previous = current?.destId === destination.id ? current.plan : undefined;
      const { plan, dropped } = generate(catalog, settings, previous);
      commit({ destId: destination.id, destination: destination.nombre, prefs: settings, plan, catalog });
      setGeneration("idle");
      setNotice(dropped.length
        ? `Al reducir los días quedaron fuera estas actividades fijadas: ${dropped.map((i) => i.name).join(", ")}. Puedes deshacer el cambio.`
        : previous ? "Itinerario actualizado; conservamos tus actividades fijadas." : `Tu itinerario en ${destination.nombre} está listo.`);
      track("trip_generated", { destination: destination.nombre, days: settings.days });
    } catch (error) {
      if (id !== run.current) return found;
      console.warn("plannerv4: no se pudo generar", error);
      setGeneration("error");
      track("trip_generation_failed", { destination: destination.nombre });
    }
    return found;
  };

  const cancel = () => {
    run.current += 1;
    setGeneration("idle");
    setNotice("Cancelamos la búsqueda. Tus preferencias siguen aquí.");
  };

  const edit = (action: string, plan: Plan | null, message: string, failure = "") => {
    if (!trip || !plan || plan === trip.plan) return setNotice(failure);
    commit({ ...trip, plan });
    setNotice(message);
    track("trip_edited", { action });
  };

  const actions = {
    replace: (day: number, i: number) => trip && edit("replace", replaceItem(trip.plan, day, i, trip.catalog),
      "Actividad cambiada y fijada.", "No quedan actividades sin usar para este horario."),
    remove: (day: number, i: number) => trip && edit("remove", removeItem(trip.plan, day, i), "Actividad quitada."),
    move: (day: number, i: number, delta: -1 | 1) => trip && edit("reorder", moveItem(trip.plan, day, i, delta), "Orden cambiado; fijamos la actividad que moviste."),
    lock: (day: number, i: number) => trip && edit("lock", toggleLock(trip.plan, day, i),
      trip.plan.days[day]?.[i]?.locked ? "Actividad liberada." : "Actividad fijada: se mantiene al regenerar."),
  };

  const undo = () => {
    const last = history.at(-1);
    if (!last) return;
    setHistory((h) => h.slice(0, -1));
    setTrip(last);
    setNotice("Deshicimos el último cambio.");
    track("trip_edited", { action: "undo" });
  };

  const stale = !!trip && (trip.destId !== prefs.destId || JSON.stringify(trip.prefs) !== JSON.stringify(tripPrefs(prefs)));

  return {
    prefs, update, search, errors, trip, stale, generation, notice, submit, cancel, actions, undo,
    canUndo: history.length > 0, destinations, rates, rate, fx,
  };
}

export type Planner = ReturnType<typeof usePlanner>;
