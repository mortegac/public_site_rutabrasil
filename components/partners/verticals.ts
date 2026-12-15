import type { BusinessType } from "@/lib/signup";
import type { Faq } from "./ui";

export interface Vertical {
  type: BusinessType;
  name: string;
  card: string;
  metaTitle: string;
  description: string;
  title: string;
  intro: string;
  travelerTitle: string;
  travelerLead: string;
  questions: { title: string; text: string }[];
  prepare: string[];
  faqs: Faq[];
}

export const VERTICALS: Record<string, Vertical> = {
  alojamientos: {
    type: "ALOJAMIENTO",
    name: "Alojamientos",
    card: "Posadas, hoteles, hostales y casas de temporada.",
    metaTitle: "Registra tu posada u hotel en Brasil",
    description: "RutaBusiness para posadas, hoteles y hostales de Brasil: postula tu alojamiento para viajeros latinoamericanos que planifican su estadía.",
    title: "Tu posada, en los planes del viajero",
    intro: "Antes de reservar, quien viaja quiere saber en qué zona quedarse y qué tendrá cerca. Cuéntalo en su idioma.",
    travelerTitle: "Lo que un huésped necesita saber",
    travelerLead: "Un buen perfil de alojamiento responde estas dudas sin obligar a preguntar.",
    questions: [
      { title: "Ubicación real", text: "Distancia a la playa, al centro y al transporte, y cómo es el barrio de noche." },
      { title: "Precio por temporada", text: "Cuánto cambia la tarifa entre verano, Año Nuevo, Carnaval y temporada baja." },
      { title: "Condiciones", text: "Horarios de llegada y salida, política de cancelación y medios de pago para extranjeros." },
      { title: "Comodidades", text: "Desayuno, aire acondicionado, wifi, estacionamiento y si recibes niños o mascotas." },
    ],
    prepare: ["Fotografías propias de habitaciones y áreas comunes", "Tipos de habitación y capacidad", "Tarifas en reales por temporada", "Dirección y canal de contacto para consultas"],
    faqs: [
      { q: "¿RutaBrasil administra mis reservas o mi calendario?", a: "No. Hoy solo recibimos solicitudes de incorporación; no hay motor de reservas ni sincronización de calendarios." },
      { q: "¿Puede postular una casa de temporada?", a: "Sí. Indica en el mensaje qué tipo de alojamiento ofreces y cuántas personas recibe." },
      { q: "¿Reemplaza a las plataformas de reserva que ya uso?", a: "No. Puedes seguir usándolas; la solicitud no exige exclusividad." },
    ],
  },
  restaurantes: {
    type: "RESTAURANTE",
    name: "Restaurantes",
    card: "Restaurantes, bares, cafés y barracas de playa.",
    metaTitle: "Registra tu restaurante en Brasil",
    description: "RutaBusiness para restaurantes, bares y barracas de playa en Brasil: postula para aparecer en itinerarios de viajeros latinoamericanos.",
    title: "Tu mesa, parte del recorrido del día",
    intro: "Quien arma su día en Brasil también decide dónde comer. Queremos sugerirle lugares que encajen con su ruta.",
    travelerTitle: "Lo que un comensal quiere saber",
    travelerLead: "La elección depende de detalles concretos, sobre todo cuando no conoce la ciudad.",
    questions: [
      { title: "Qué se come", text: "Especialidades de la casa explicadas en español y opciones vegetarianas o sin gluten." },
      { title: "Cuánto se gasta", text: "Precio aproximado por persona y si los platos se comparten." },
      { title: "Cuándo ir", text: "Días y horarios de atención, y si conviene reservar en temporada alta." },
      { title: "Cómo pagar", text: "Tarjetas internacionales, Pix, efectivo y cargo por servicio." },
    ],
    prepare: ["Fotografías propias de platos y del local", "Carta con precios en reales", "Horarios de atención", "Dirección exacta y teléfono para reservas"],
    faqs: [
      { q: "¿Tengo que ofrecer descuentos?", a: "No es un requisito para postular." },
      { q: "¿Puede postular una barraca de playa?", a: "Sí. Indica la playa y los meses en que atiendes." },
      { q: "¿Toman pedidos o cobran por reserva?", a: "No. No hay pedidos, reservas ni cobros activos en RutaBrasil." },
    ],
  },
  "operadores-turisticos": {
    type: "OPERADOR",
    name: "Operadores turísticos",
    card: "Tours, paseos en barco, guías y experiencias.",
    metaTitle: "Registra tus tours y experiencias en Brasil",
    description: "RutaBusiness para operadores de tours, paseos y experiencias en Brasil: postula tus actividades para viajeros de Latinoamérica.",
    title: "Tus excursiones, en el día que corresponde",
    intro: "Una actividad se elige cuando el viajero ordena su itinerario. Ahí queremos que pueda encontrar la tuya.",
    travelerTitle: "Lo que un pasajero revisa antes de salir",
    travelerLead: "La claridad evita cancelaciones y malentendidos.",
    questions: [
      { title: "Qué incluye", text: "Traslados, equipamiento, comidas, entradas y tasas que se pagan aparte." },
      { title: "Duración y dificultad", text: "Hora de salida, regreso, exigencia física y edad mínima." },
      { title: "Clima y mareas", text: "Cuándo se suspende la salida y cómo se reprograma o devuelve el pago." },
      { title: "Seguridad y permisos", text: "Registros y autorizaciones que respaldan tu operación." },
    ],
    prepare: ["Lista de actividades con duración y punto de encuentro", "Precios en reales por persona o grupo", "Documentación comercial y registros que tengas, como Cadastur", "Idiomas en los que atienden tus guías"],
    faqs: [
      { q: "¿Venden mis excursiones o cobran a los pasajeros?", a: "No por ahora. No hay reservas ni pagos activos." },
      { q: "¿Qué comisión tendrían las reservas?", a: "No está definida: se propone según el margen disponible y deberá acordarse antes de activarse." },
      { q: "¿Puede postular un guía independiente?", a: "Sí. Indica las ciudades donde trabajas y tus acreditaciones." },
    ],
  },
  transporte: {
    type: "TRANSPORTE",
    name: "Transporte",
    card: "Traslados, transfers, vans y alquiler de vehículos.",
    metaTitle: "Registra tu servicio de traslados en Brasil",
    description: "RutaBusiness para traslados, transfers y alquiler de vehículos en Brasil: postula tu servicio para viajeros que llegan desde Latinoamérica.",
    title: "El primer viaje empieza al aterrizar",
    intro: "Llegar del aeropuerto al alojamiento o moverse entre playas es una duda habitual. Muestra cómo la resuelves.",
    travelerTitle: "Lo que un pasajero quiere confirmar",
    travelerLead: "Cuanto más preciso el trayecto, más fácil decidir.",
    questions: [
      { title: "Trayectos", text: "Aeropuertos, terminales y ciudades que cubres, con duración estimada." },
      { title: "Capacidad y equipaje", text: "Pasajeros por vehículo, maletas admitidas y sillas infantiles." },
      { title: "Vuelos atrasados", text: "Cuánto esperas y cómo te avisan si cambia la llegada." },
      { title: "Precio cerrado", text: "Qué incluye la tarifa: peajes, horario nocturno y paradas." },
    ],
    prepare: ["Rutas frecuentes y tarifas en reales", "Tipos de vehículo y capacidad", "Licencias, seguros y documentación comercial", "Contacto disponible en horarios de llegada"],
    faqs: [
      { q: "¿Envían solicitudes de viaje en tiempo real?", a: "No. No es una aplicación de despacho; hoy solo recibimos solicitudes de incorporación." },
      { q: "¿Puede postular un conductor particular?", a: "Puedes postular; la revisión considera las licencias y autorizaciones que exija tu actividad." },
      { q: "¿Sirve para alquiler de vehículos?", a: "Sí. Elige transporte y detalla tu flota y puntos de retiro en el mensaje." },
    ],
  },
};
