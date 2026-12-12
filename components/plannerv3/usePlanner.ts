"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { fetchDestinations, fetchPlaces, fetchRate } from "@/lib/plannerv2/api";
import { todayISO } from "@/lib/plannerv2/format";
import { CURRENCY_BY_COUNTRY } from "@/lib/plannerv2/types";
import { track } from "@/lib/plannerv3/analytics";
import { fetchPlannerRates } from "@/lib/plannerv3/api";
import { EMPTY_DRAFT, insertItem, moveItem, removeItem, saveItem, type Draft } from "@/lib/plannerv3/edit";
import { budgetOf, generate, toCatalog } from "@/lib/plannerv3/itinerary";
import { DEFAULT_SETTINGS, MAX_INTERESTS, PACES, type Days, type Interest, type Item, type Settings } from "@/lib/plannerv3/types";
import { useLoad } from "../plannerv2/useLoad";

const destinationsLoader = () => fetchDestinations();
const ratesLoader = () => fetchPlannerRates();
const DEFAULT_SLUG = "ilha-grande";
const REPLACED = "Recalculamos tu itinerario y reemplazamos tus cambios manuales";

export interface Editor {
  day: number;
  /** null = actividad nueva. */
  id: string | null;
  draft: Draft;
  /** Cambia cada vez que hay que volver a enfocar el nombre. */
  focus: number;
}

export interface ToastData {
  key: number;
  message: string;
  undo?: () => void;
}

export function usePlanner() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [origin, setOrigin] = useState("Chile");
  // Itinerario con cambios manuales; null = el generado a partir de los ajustes.
  const [edits, setEdits] = useState<Days | null>(null);
  const [editor, setEditor] = useState<Editor | null>(null);
  const [toast, setToast] = useState<ToastData | null>(null);
  const [status, setStatus] = useState({ key: 0, message: "" });

  const destinations = useLoad("destinations", destinationsLoader);
  const rates = useLoad("rates", ratesLoader);
  const list = destinations.data;
  const destination = list?.find((d) => d.id === settings.destId) ?? list?.find((d) => d.slug === DEFAULT_SLUG) ?? list?.[0];
  const places = useLoad(destination?.id ?? null, fetchPlaces);
  const fx = useLoad(CURRENCY_BY_COUNTRY[origin] ?? null, fetchRate);

  const catalog = useMemo(() => (places.data ? toCatalog(places.data, todayISO()) : null), [places.data]);
  const days = useMemo(() => edits ?? (catalog?.length ? generate(catalog, settings) : null), [edits, catalog, settings]);
  const rate = rates.data?.find((r) => r.id === settings.level);
  const budget = days && rate ? budgetOf(days, settings, rate) : null;

  useEffect(() => {
    if (!status.message) return;
    const t = setTimeout(() => setStatus((s) => ({ ...s, message: "" })), 2800);
    return () => clearTimeout(t);
  }, [status.key, status.message]);

  // Deshacer pendiente de una regeneración: sobrevive a más ajustes y avisos.
  const regen = useRef<(() => void) | null>(null);
  const notify = useCallback((message: string, undo?: () => void) => {
    const action = undo ?? regen.current ?? undefined;
    setToast((t) => ({ key: (t?.key ?? 0) + 1, message, undo: action }));
  }, []);
  const closeToast = useCallback(() => {
    regen.current = null;
    setToast(null);
  }, []);

  /** Cualquier ajuste regenera; con cambios manuales se puede deshacer. */
  const change = (patch: Partial<Settings>, field: string, value: string | number, message = "Itinerario recalculado") => {
    // Tocar la opción ya elegida no descarta los cambios manuales.
    if (Object.entries(patch).every(([k, v]) => settings[k as keyof Settings] === v)) return;
    if (edits) {
      // Se guarda lo anterior a la primera regeneración que pisó cambios manuales.
      const previous = { settings, edits };
      regen.current = () => {
        regen.current = null;
        setSettings(previous.settings);
        setEdits(previous.edits);
        setEditor(null);
        track("edit_undo", { source: "regen" });
      };
    }
    setSettings({ ...settings, ...patch });
    setEdits(null);
    setEditor(null);
    setToast(null);
    setStatus((s) => ({ key: s.key + 1, message }));
    track("trip_setting_changed", { field, value });
    if (regen.current) notify(REPLACED);
  };

  const toggleInterest = (k: Interest) => {
    const on = settings.interests.includes(k);
    if (on && settings.interests.length === 1) return;
    if (!on && settings.interests.length >= MAX_INTERESTS) {
      return notify("Puedes elegir hasta 3 intereses. Quita uno para cambiarlo.");
    }
    const interests = on ? settings.interests.filter((i) => i !== k) : [...settings.interests, k];
    change({ interests }, "intereses", interests.join(","));
  };

  const edited = (next: Days, action: string, day: number, isCustom: boolean) => {
    // Una edición nueva invalida el Deshacer anterior (lo pisaría).
    if (regen.current) closeToast();
    setEdits(next);
    track("itinerary_edited", { action, day: day + 1, is_custom: isCustom });
  };

  const openEditor = (day: number, item?: Item) =>
    setEditor((e) => ({
      day, id: item?.id ?? null, focus: (e?.focus ?? 0) + 1,
      draft: item
        ? { name: item.name, time: item.time, note: item.note, cost: item.cost ? String(item.cost) : "", unknown: item.cost === null }
        : EMPTY_DRAFT,
    }));

  const submitEditor = () => {
    if (!editor || !days) return;
    const adding = editor.id === null;
    const id = editor.id ?? crypto.randomUUID();
    const { day, draft } = editor;
    const current = days[day]?.find((i) => i.id === id);
    edited(saveItem(days, day, id, draft, adding), adding ? "add" : "edit", day, adding || !!current?.mine);
    setEditor(null);
    if (adding) {
      notify(`Agregaste «${draft.name.trim()}» al día ${day + 1}`, () => {
        setEdits((d) => d && removeItem(d, day, id));
        setEditor((e) => (e?.id === id ? null : e));
        track("edit_undo", { source: "add" });
      });
    }
  };

  const move = (day: number, index: number, delta: -1 | 1) => {
    if (days) edited(moveItem(days, day, index, delta), delta < 0 ? "up" : "down", day, !!days[day]?.[index]?.mine);
  };

  const remove = (day: number, index: number) => {
    const item = days?.[day]?.[index];
    if (!days || !item) return;
    if (days[day]!.length === 1) return notify("Cada día necesita al menos una actividad.");
    edited(removeItem(days, day, item.id), "remove", day, !!item.mine);
    if (editor?.id === item.id) setEditor(null);
    notify(`Quitaste «${item.name}»`, () => {
      setEdits((d) => d && insertItem(d, day, index, item));
      track("edit_undo", { source: "remove" });
    });
  };

  return {
    settings, origin, setOrigin, destinations, destination, places, rates, rate, fx, catalog, days, budget,
    editor, setEditor, openEditor, submitEditor, move, remove, toast, closeToast, notify,
    status: status.message, toggleInterest, change,
    paceName: PACES[settings.pace].name,
  };
}

export type Planner = ReturnType<typeof usePlanner>;
