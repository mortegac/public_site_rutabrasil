// Espejo en el cliente de rutabrasil-backend/amplify/functions/partner-signup/validate.ts.
// El servidor vuelve a validar todo: si cambia una regla allí, cámbiala aquí.
export type SignupKind = "partner" | "business";
export type SignupValues = Record<string, string>;
export type SignupErrors = Partial<Record<string, string>>;

export const PERFILES = [
  ["CREADOR", "Creador de contenido o influencer"],
  ["AGENCIA", "Agencia de viajes"],
  ["EMBAJADOR", "Embajador de Brasil"],
  ["AFILIADO", "Afiliado digital"],
] as const;

export const TIPOS = [
  ["ALOJAMIENTO", "Alojamiento"],
  ["RESTAURANTE", "Restaurante"],
  ["OPERADOR", "Operador turístico (tours y experiencias)"],
  ["TRANSPORTE", "Transporte y traslados"],
  ["SERVICIO", "Otro servicio turístico"],
] as const;

export type BusinessType = (typeof TIPOS)[number][0];

// Precios propuestos, pendientes de validación: no se cobra nada.
export const PLANES = [
  { id: "BASIC", nombre: "Business Basic", precio: "Gratis", incluye: ["Perfil comercial", "Información de contacto", "Presencia básica", "Solicitud de incorporación"] },
  { id: "PRO", nombre: "Business Pro", precio: "US$29/mes", incluye: ["Perfil ampliado", "Catálogo de servicios", "Estadísticas", "Gestión de promociones"] },
  { id: "PREMIUM", nombre: "Business Premium", precio: "US$79/mes", incluye: ["Todo lo de Pro", "Campañas comerciales", "Estadísticas avanzadas", "Espacios patrocinados identificados"] },
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Devuelve un mensaje por campo inválido; la clave es el nombre del campo. */
export function validateSignup(kind: SignupKind, d: SignupValues, consent: boolean): SignupErrors {
  const errors: SignupErrors = {};
  const take = (key: string, label: string, max: number, min = 0) => {
    const v = (d[key] ?? "").trim();
    if (min && v.length < min) errors[key] = `${label}: escribe al menos ${min} caracteres.`;
    else if (v.length > max) errors[key] = `${label}: usa como máximo ${max} caracteres.`;
    return v;
  };
  const oneOf = (key: string, label: string, list: readonly string[]) => {
    if (!list.includes(d[key] ?? "")) errors[key] = `${label}: elige una opción de la lista.`;
  };

  take("nombre", kind === "partner" ? "Nombre" : "Nombre del negocio", 100, 2);
  const email = take("email", "Correo", 120, 5).toLowerCase();
  if (email.length >= 5 && !EMAIL_RE.test(email)) errors.email = "Correo: usa el formato nombre@dominio.com.";
  const tel = take("telefono", "Teléfono", 30, kind === "business" ? 8 : 0);
  if (tel && !/^\+?[\d\s()-]{8,}$/.test(tel)) errors.telefono = "Teléfono: usa solo números con código de país, por ejemplo +55 21 99999-0000.";
  const redes = take("redes", "Redes sociales", 400);
  if (kind === "partner" && !redes) errors.redes = "Redes sociales: ingresa al menos una (Instagram, TikTok, Facebook o X).";
  take("mensaje", "Mensaje", 1000);
  if (kind === "partner") {
    take("pais", "País", 60, 2);
    take("audiencia", "Audiencia", 100);
    oneOf("tipoPerfil", "Tipo de perfil", PERFILES.map(([v]) => v));
  } else {
    take("contacto", "Persona de contacto", 100, 2);
    oneOf("tipo", "Tipo de negocio", TIPOS.map(([v]) => v));
    oneOf("plan", "Plan", PLANES.map((p) => p.id));
    const slug = take("destinoSlug", "Ciudad", 60, 2);
    if (slug && !/^[a-z0-9-]+$/.test(slug)) errors.destinoSlug = "Ciudad: elige una ciudad de la lista.";
    take("direccion", "Dirección", 200);
    const web = take("sitioWeb", "Sitio web", 200);
    if (web && !/^https?:\/\/\S+\.\S+$/.test(web)) errors.sitioWeb = "Sitio web: empieza con https://.";
  }
  if (!consent) errors.consent = "Condiciones: debes aceptar el aviso de privacidad y los términos.";
  return errors;
}

/** Carga útil: solo campos con contenido, recortados. */
export function signupPayload(values: SignupValues) {
  const filled = Object.entries(values)
    .map(([k, v]) => [k, v.trim()] as const)
    .filter(([, v]) => v !== "");
  return { ...Object.fromEntries(filled), consent: true };
}

export const SOCIALS = [
  ["instagram", "Instagram", "@usuario o enlace"],
  ["tiktok", "TikTok", "@usuario o enlace"],
  ["facebook", "Facebook", "Página o enlace"],
  ["x", "X", "@usuario o enlace"],
] as const;

/** Une las redes completadas en una sola línea: "Instagram: @a | TikTok: @b". */
export const joinSocials = (v: SignupValues) =>
  SOCIALS.filter(([k]) => v[`red_${k}`]?.trim()).map(([k, label]) => `${label}: ${v[`red_${k}`].trim()}`).join(" | ");
