export const MAIN_COUNTRIES = ["Chile", "Argentina", "Uruguay", "Perú", "Colombia"] as const;
export const MORE_COUNTRIES = ["Paraguay", "México", "Bolivia", "Ecuador", "Venezuela", "Estados Unidos", "España"] as const;
export const ALL_COUNTRIES: readonly string[] = [...MAIN_COUNTRIES, ...MORE_COUNTRIES];
export const OTHER_COUNTRY = "Otro país";

export const FLAGS: Record<string, string> = {
  Chile: "🇨🇱", Argentina: "🇦🇷", Uruguay: "🇺🇾", Paraguay: "🇵🇾", "Perú": "🇵🇪", Colombia: "🇨🇴", "México": "🇲🇽",
  "Otro país": "🌎", Bolivia: "🇧🇴", Ecuador: "🇪🇨", Venezuela: "🇻🇪", "Estados Unidos": "🇺🇸", "España": "🇪🇸",
};

export const CURRENCY_BY_COUNTRY: Record<string, string> = {
  Chile: "CLP", Argentina: "ARS", Colombia: "COP", "Perú": "PEN", Uruguay: "UYU", Paraguay: "PYG", Bolivia: "BOB",
  "México": "MXN", Venezuela: "VES", Ecuador: "USD", "Estados Unidos": "USD", "España": "EUR",
};

export const UNSURE = "No sé";
export const PACES = ["Relajado", "Equilibrado", "Intenso", UNSURE] as const;
export const INTERESTS = ["Playas", "Naturaleza", "Cultura", "Gastronomía", "Aventura", "Relax", "Fiesta", UNSURE] as const;
export const BUDGETS = ["Económico", "Intermedio", "Confort", UNSURE] as const;
export const MOBILITY = ["A pie y transporte público", "Auto arrendado", "Traslados y tours", UNSURE] as const;

/** Preferencias no sensibles: lo único que se guarda en localStorage. */
export interface Prefs {
  origin: string;
  destinationId: string;
  destinationName: string;
  startDate: string;
  days: string;
  adults: string;
  children: string;
  pace: string;
  interests: string[];
  budget: string;
  mobility: string;
}

export const DEFAULT_PREFS: Prefs = {
  origin: "", destinationId: "", destinationName: "", startDate: "", days: "7", adults: "2", children: "0",
  pace: "", interests: [], budget: "", mobility: "",
};

/** Datos personales: solo en memoria. */
export interface Contact {
  email: string;
  name: string;
  dial: string;
  phone: string;
  consent: boolean;
  marketing: boolean;
}

export const STEP_TITLES = [
  "¿Desde dónde comienza tu aventura?",
  "¿Qué Brasil quieres descubrir?",
  "¿Cómo será tu viaje?",
  "Viaja a tu manera",
  "Tu viaje toma forma",
  "No pierdas tu aventura",
  "Queremos conocerte",
  "Tu viaje, siempre a mano",
] as const;

export const STEP = { origin: 0, destination: 1, group: 2, style: 3, preview: 4, email: 5, name: 6, phone: 7 } as const;

export type FieldErrors = Record<string, string>;
