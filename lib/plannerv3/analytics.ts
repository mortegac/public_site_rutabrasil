import { bridge } from "../tracking/index.ts";

/** Eventos para GTM. Nunca incluir correo ni teléfono. */
export function track(event: string, props: Record<string, string | number | boolean> = {}) {
  const w = window as Window & { dataLayer?: object[] };
  (w.dataLayer ??= []).push({ event, ...props });
  bridge(event, props);
}
