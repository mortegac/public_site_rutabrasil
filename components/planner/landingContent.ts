/** Contenido de la landing /planner. Las FAQ alimentan tanto el acordeón visible como el JSON-LD FAQPage. */

export interface Faq { readonly q: string; readonly a: string }

export const FAQS: readonly Faq[] = [
  { q: "¿RutaPlanner es gratis?", a: "Sí. Crear, editar y consultar tu itinerario es gratis y no necesitas registrarte para empezar. Si en el futuro se ofrecen funciones adicionales, lo indicaremos de forma explícita antes de cualquier cobro." },
  { q: "¿Necesito instalar una aplicación o crear una cuenta?", a: "No. RutaPlanner funciona en el navegador y puedes armar tu ruta sin registro. Instalarlo en tu dispositivo es opcional." },
  { q: "¿Dónde se guarda mi viaje?", a: "En el navegador del dispositivo donde lo creaste. Por ahora no se sincroniza entre dispositivos: si cambias de teléfono o computador, o borras los datos del navegador, el viaje no aparecerá allí." },
  { q: "¿Cómo recupero un viaje en otro dispositivo?", a: "Si guardaste tu viaje y tienes su enlace o una copia, puedes abrirlo desde la opción «Tengo un enlace o copia de viaje» de Mi viaje. Sin enlace ni copia, no es posible recuperarlo." },
  { q: "¿Qué tan exacto es el presupuesto?", a: "Es una estimación orientativa con precios de referencia en reales. Tarifas, horarios y disponibilidad cambian; confirma siempre los valores finales con cada proveedor antes de reservar." },
  { q: "¿Funciona sin conexión?", a: "Solo en parte. Puedes consultar el viaje que ya tienes guardado en el dispositivo, pero crear o regenerar un itinerario, ver mapas y actualizar el clima requieren internet." },
  { q: "¿El clima que muestra es exacto?", a: "Es referencial. Sirve para anticipar si conviene mover una actividad, pero el pronóstico cambia: revísalo de nuevo cerca de tu fecha de viaje." },
  { q: "¿Qué destinos puedo planificar?", a: "Los destinos disponibles en el asistente, como Maragogi, Río de Janeiro, Florianópolis, Jericoacoara o Fernando de Noronha. Puedes explorarlos en la guía de destinos." },
  { q: "¿Cómo contacto al equipo?", a: "Escríbenos a hola@rutabrasil.co y cuéntanos qué necesitas. Para saber cómo tratamos tus datos, consulta el aviso de privacidad." },
];

export interface ExampleActivity {
  readonly time: string;
  readonly title: string;
  readonly meta: string;
  readonly price: string;
  /** Texto del traslado hacia la siguiente actividad (la última no lleva). */
  readonly transfer?: string;
}

export type WeatherKind = "sun" | "cloud" | "rain";

/** Clima ilustrativo del ejemplo: no es un pronóstico real. */
export interface ExampleWeather { readonly kind: WeatherKind; readonly max: number; readonly min: number; readonly label: string; readonly rain: number }

export interface ExampleDay {
  readonly n: number;
  readonly weather: ExampleWeather;
  readonly theme: string;
  readonly activities: readonly ExampleActivity[];
}

const CHECK = "Revisa precios con el proveedor";

export const EXAMPLE_DAYS: readonly ExampleDay[] = [
  {
    n: 1, weather: { kind: "sun", max: 30, min: 25, label: "Sol", rain: 0 }, theme: "Llegada",
    activities: [
      { time: "10:00", title: "Llegada a Maceió y traslado a Maragogi", meta: "Aeropuerto de Maceió (MCZ) · cerca de 2 horas por carretera", price: CHECK, transfer: "Traslado al siguiente punto · trayecto largo por carretera" },
      { time: "15:00", title: "Instalación y almuerzo tranquilo", meta: "Centro de Maragogi · cocina local", price: CHECK, transfer: "Traslado al siguiente punto · trayecto corto" },
      { time: "17:00", title: "Paseo por la costa al atardecer", meta: "Playa de Maragogi · a pie", price: "Gratis" },
    ],
  },
  {
    n: 2, weather: { kind: "cloud", max: 29, min: 24, label: "Nublado", rain: 10 }, theme: "Galés",
    activities: [
      { time: "08:30", title: "Desayuno y salida a la playa", meta: "Maragogi · llega temprano para evitar el sol fuerte", price: CHECK, transfer: "Traslado al siguiente punto · trayecto corto" },
      { time: "10:00", title: "Paseo a los Galés de Maragogi", meta: "Piscinas naturales sobre arrecifes · el horario depende de la marea", price: CHECK, transfer: "Traslado al siguiente punto · trayecto corto" },
      { time: "14:00", title: "Almuerzo frente al mar", meta: "Costa de Maragogi", price: CHECK },
    ],
  },
  {
    n: 3, weather: { kind: "rain", max: 28, min: 24, label: "Lluvia", rain: 30 }, theme: "Regreso",
    activities: [
      { time: "09:00", title: "Mañana libre en la playa", meta: "Playa de Maragogi", price: "Gratis", transfer: "Traslado al siguiente punto · trayecto corto" },
      { time: "12:00", title: "Almuerzo y recuerdos de viaje", meta: "Centro de Maragogi", price: CHECK, transfer: "Traslado al siguiente punto · trayecto largo por carretera" },
      { time: "14:30", title: "Regreso a Maceió con margen antes del vuelo", meta: "Aeropuerto de Maceió (MCZ) · cerca de 2 horas por carretera", price: CHECK },
    ],
  },
];
