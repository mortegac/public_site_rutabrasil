import type { Step } from "./ui";

const HOY = "Disponible hoy";
const PRONTO = "En preparación";

export const BUSINESS_STEPS: Step[] = [
  { title: "Descubrimiento", text: "Conoce RutaBrasil y su propuesta comercial.", status: HOY },
  { title: "Registro", text: "Selecciona el tipo de negocio y ubicación.", status: HOY },
  { title: "Verificación", text: "Validación de identidad y documentación comercial.", status: "Revisión manual" },
  { title: "Configuración", text: "Carga fotografías, servicios, precios y horarios.", status: PRONTO },
  { title: "Publicación", text: "Tu negocio aparece en las secciones correspondientes.", status: PRONTO },
  { title: "Conversión", text: "Recibe consultas o reservas de viajeros.", status: PRONTO },
  { title: "Crecimiento", text: "Consulta resultados y mejora tu oferta.", status: PRONTO },
];

export const AFFILIATE_STEPS: Step[] = [
  { title: "Conoce el programa", text: "Comprende beneficios y comisiones.", status: HOY },
  { title: "Crea tu cuenta", text: "Registro y aceptación de condiciones.", status: "Hoy: solo solicitud, sin cuenta todavía" },
  { title: "Activa tu enlace", text: "Recibe herramientas de promoción.", status: PRONTO },
  { title: "Promociona", text: "Comparte destinos, guías y RutaPlanner.", status: PRONTO },
  { title: "Genera conversiones", text: "Los viajeros compran productos elegibles.", status: PRONTO },
  { title: "Recibe ingresos", text: "Liquidación de comisiones aprobadas.", status: PRONTO },
];
