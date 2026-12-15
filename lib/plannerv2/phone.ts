// Port del campo de teléfono de public/planner.html (libphonenumber-js por CDN).
export const PHONE_SCRIPT = "https://cdn.jsdelivr.net/npm/libphonenumber-js@1.11.18/bundle/libphonenumber-js.min.js";

export const PHONE_COUNTRIES = [
  ["CL", "Chile", "+56"], ["AR", "Argentina", "+54"], ["BR", "Brasil", "+55"], ["UY", "Uruguay", "+598"],
  ["PY", "Paraguay", "+595"], ["PE", "Perú", "+51"], ["CO", "Colombia", "+57"], ["MX", "México", "+52"],
  ["BO", "Bolivia", "+591"], ["EC", "Ecuador", "+593"], ["VE", "Venezuela", "+58"], ["US", "Estados Unidos", "+1"],
  ["ES", "España", "+34"],
] as const;

export const flagOf = (iso: string) => String.fromCodePoint(...[...iso].map((c) => 127397 + c.charCodeAt(0)));

export const dialForCountry = (name: string): string => PHONE_COUNTRIES.find((c) => c[1] === name)?.[2] ?? "+56";

interface LibPhone {
  AsYouType: new (iso: string) => { input(digits: string): string };
  isValidPhoneNumber(e164: string): boolean;
}

const lib = () => (typeof window === "undefined" ? undefined : (window as Window & { libphonenumber?: LibPhone }).libphonenumber);

export function formatPhone(dial: string, digits: string): string {
  const L = lib();
  const iso = (PHONE_COUNTRIES.find((c) => c[2] === dial) ?? PHONE_COUNTRIES[0])[0];
  return L && digits ? new L.AsYouType(iso).input(digits) : digits;
}

export const isValidPhone = (e164: string): boolean | undefined => lib()?.isValidPhoneNumber(e164);

/** País (ISO) de un prefijo telefónico; "+1" se asigna a Estados Unidos. */
export const isoForDial = (dial: string): string | undefined => PHONE_COUNTRIES.find((c) => c[2] === dial)?.[0];
