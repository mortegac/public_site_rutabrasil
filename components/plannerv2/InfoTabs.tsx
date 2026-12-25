import { useState } from "react";
import { totals, type Plan } from "@/lib/plannerv2/itinerary";
import { brl, local, longDate, priceLabel } from "@/lib/plannerv2/format";
import { CURRENCY_BY_COUNTRY } from "@/lib/plannerv2/types";
import type { Rate } from "@/lib/plannerv2/api";
import type { Loaded } from "./useLoad";
import { Icon, btnGhost } from "./ui";
import Link from "@/components/ui/LocaleLink";

const link = "inline-flex min-h-11 items-center gap-1 font-bold text-teal underline";

export function MapTab({ plan, destination }: { plan: Plan; destination: string }) {
  const places = [...new Set(plan.days.flatMap((d) => d.items.map((i) => i.placeName)))];
  return (
    <>
      <p className="mb-2 text-sm text-muted">Abre cada lugar en Google Maps. No se calculan rutas ni distancias.</p>
      <ul className="divide-y divide-brand/10">
        {places.map((p) => (
          <li key={p} className="flex items-center justify-between gap-3">
            <span className="min-w-0 font-semibold text-ink break-words">{p}</span>
            <a className={`${link} shrink-0`} target="_blank" rel="noopener noreferrer"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p} ${destination} Brasil`)}`}>
              Ver mapa<Icon name="external" size={14} />
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

export function BudgetTab({ plan, travelers, rate, origin }: { plan: Plan; travelers: number; rate: Loaded<Rate | null>; origin: string }) {
  const t = totals(plan);
  const r = rate.data ?? null;
  return (
    <>
      <div className="rounded-xl bg-brand p-4 text-white">
        <p className="text-xs font-bold uppercase tracking-widest text-gold">Actividades con precio conocido</p>
        <p className="font-heading text-2xl font-extrabold break-words">{t.known ? priceLabel(t.total, r) : "Precio no disponible"}</p>
        {t.known > 0 && <p className="text-sm text-brand-light">Por persona: {brl(t.total / travelers)} {local(t.total / travelers, r)}</p>}
      </div>
      <ul className="my-3 divide-y divide-brand/10">
        {plan.days.map((d) => {
          const day = totals({ ...plan, days: [d] });
          return (
            <li key={d.dia} className="flex flex-wrap justify-between gap-2 py-2 text-sm">
              <span className="text-ink">Día {d.dia} · {d.tema}</span>
              <strong className="text-brand">
                {!day.count ? "Sin actividades" : !day.known ? "Precio no disponible" : priceLabel(day.total, r)}
                {day.known > 0 && day.unknown > 0 ? ` + ${day.unknown} sin precio` : ""}
              </strong>
            </li>
          );
        })}
      </ul>
      <div className="rounded-xl bg-sand p-3 text-sm text-brand">
        <p>La estimación incluye solo actividades con precio conocido, para todo el grupo y sin descuentos para niños. No incluye vuelos, alojamiento, comidas ni transporte.</p>
        {t.unknown > 0 && <p className="mt-1 font-bold">{t.unknown === 1 ? "1 actividad sin precio disponible: no está sumada." : `${t.unknown} actividades sin precio disponible: no están sumadas.`}</p>}
        {r ? (
          <p className="mt-1">Conversión referencial a {r.moneda}, tasa del {longDate(r.fechaActualizacion)}.</p>
        ) : CURRENCY_BY_COUNTRY[origin] && !rate.loading ? (
          <p className="mt-1">No hay tasa de cambio disponible: los montos se muestran en reales (BRL).</p>
        ) : null}
        {rate.error && <button type="button" className={`${btnGhost} mt-2`} onClick={rate.retry}>Reintentar tasa de cambio</button>}
      </div>
    </>
  );
}

// Mismos ítems y guías que CHECK_POSTS / DOCS_POSTS de public/planner.html.
const DOCS_POSTS: Record<string, string> = {
  Chile: "chile", Argentina: "argentina", Uruguay: "uruguay", Paraguay: "paraguay", "Perú": "peru", Colombia: "colombia", "México": "mexico",
};
const CHECKS = [
  ["Revisar documentos y requisitos oficiales", "documentos-requisitos-entrar-a-brasil"],
  ["Confirmar alojamiento y transporte", "confirmar-alojamiento-y-transporte-brasil"],
  ["Revisar seguro de viaje", "seguro-de-viaje-brasil"],
  ["Preparar medios de pago y efectivo", "medios-de-pago-y-efectivo-brasil"],
  ["Organizar conexión a internet", "internet-en-brasil-esim-chip-roaming"],
  ["Consultar clima y mareas cuando corresponda", "clima-y-mareas-en-brasil"],
  ["Guardar contactos de emergencia", "contactos-de-emergencia-en-brasil"],
  ["Preparar equipaje", "equipaje-para-brasil-que-llevar"],
] as const;

export function ChecklistTab({ origin }: { origin: string }) {
  const [done, setDone] = useState<string[]>([]);
  return (
    <ul className="divide-y divide-brand/10">
      {CHECKS.map(([label, slug], i) => {
        const docs = i === 0 ? DOCS_POSTS[origin] : undefined;
        return (
          <li key={slug} className="py-2">
            <label className="flex min-h-11 cursor-pointer items-center gap-3 text-ink">
              <input type="checkbox" className="size-5 shrink-0 accent-brand" checked={done.includes(slug)}
                onChange={(e) => setDone(e.target.checked ? [...done, slug] : done.filter((s) => s !== slug))} />
              <span>{i === 0 ? `${label} para ${origin}` : label}</span>
            </label>
            <Link className={`${link} ml-8 text-sm`} href={`/blog/${docs ? `requisitos-para-viajar-a-brasil-desde-${docs}` : slug}`} target="_blank" rel="noopener noreferrer">
              Ver guía<Icon name="external" size={14} />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
