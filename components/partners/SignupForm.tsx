"use client";

import Link from "@/components/ui/LocaleLink";
import PrivacyNotice from "@/components/ui/PrivacyNotice";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import PhoneField from "@/components/plannerv2/PhoneField";
import Turnstile from "@/components/plannerv2/Turnstile";
import CountryField from "@/components/ui/CountryField";
import SignupSuccess from "@/components/partners/SignupSuccess";
import { COUNTRIES, countryName } from "@/lib/countries";
import { formatPhone, isoForDial, isValidPhone } from "@/lib/plannerv2/phone";
import { ApiError, fetchDestinations, gql, type DestinationSummary } from "@/lib/plannerv2/api";
import {
  PERFILES, PLANES, SOCIALS, TIPOS, joinSocials, signupPayload, validateSignup,
  type BusinessType, type SignupErrors, type SignupKind, type SignupValues,
} from "@/lib/signup";

// Teléfono y país se guardan aparte (dial + dígitos, código ISO) y se unen al enviar.
const PARTNER_FIELDS = ["nombre", "email", "tipoPerfil", "audiencia", "mensaje", ...SOCIALS.map(([k]) => `red_${k}`)];
const BUSINESS_FIELDS = ["nombre", "contacto", "email", "tipo", "destinoSlug", "direccion", "sitioWeb", "redes", "mensaje", "plan"];
const FOCUS_ORDER = ["nombre", "contacto", "email", "telefono", "pais", "tipoPerfil", "tipo", "destinoSlug", "direccion", "sitioWeb", "plan", "audiencia", "redes", "red_instagram", "mensaje", "consent", "captcha"];
// Prefijos de los errores por campo que devuelve el servidor ("Campo: explicación").
const SERVER_LINE = /^(Formulario|Solicitud|Verificación de seguridad|Nombre|Nombre del negocio|Persona de contacto|Correo|Teléfono|País|Tipo de perfil|Tipo de negocio|Plan|Ciudad|Dirección|Sitio web|Redes sociales|Audiencia|Mensaje|Condiciones): /;

const inputClass =
  "w-full rounded-lg border bg-white px-3 py-2.5 text-[15px] text-ink placeholder:text-muted";

export default function SignupForm({ kind, defaultType }: { kind: SignupKind; defaultType?: BusinessType }) {
  const fields = kind === "partner" ? PARTNER_FIELDS : BUSINESS_FIELDS;
  const initial: SignupValues = Object.fromEntries(fields.map((f) => [f, ""]));
  if (kind === "business") Object.assign(initial, { plan: "BASIC", tipo: defaultType ?? "" });

  const [values, setValues] = useState(initial);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<SignupErrors>({});
  const [failure, setFailure] = useState("");
  const [dial, setDial] = useState("+56");
  const [digits, setDigits] = useState("");
  const [countryIso, setCountryIso] = useState("");
  const [countryTouched, setCountryTouched] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [token, setToken] = useState("");
  const [captchaRound, setCaptchaRound] = useState(0);
  const [destinations, setDestinations] = useState<DestinationSummary[] | null>(null);
  const [listFailed, setListFailed] = useState(false);
  const [listRound, setListRound] = useState(0);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (kind !== "business") return;
    let alive = true;
    fetchDestinations()
      .then((d) => alive && setDestinations(d))
      .catch(() => alive && setListFailed(true));
    return () => { alive = false; };
  }, [kind, listRound]);

  useEffect(() => {
    if (status === "done") doneRef.current?.focus();
  }, [status]);

  function set(name: string, value: string) {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
  }

  function changePhone(patch: { dial?: string; phone?: string }) {
    const nextDial = patch.dial ?? dial;
    if (patch.dial !== undefined) setDial(patch.dial);
    if (patch.phone !== undefined) setDigits(patch.phone);
    setErrors((e) => ({ ...e, telefono: undefined }));
    // El país se completa con el del teléfono mientras la persona no lo haya elegido a mano.
    const iso = isoForDial(nextDial);
    if (kind === "partner" && !countryTouched && iso && COUNTRIES.includes(iso)) {
      setCountryIso(iso);
      setErrors((e) => ({ ...e, pais: undefined }));
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const merged: SignupValues = {
      ...values,
      telefono: digits ? `${dial} ${formatPhone(dial, digits)}` : "",
      ...(kind === "partner" ? { pais: countryIso ? countryName(countryIso, "es") : "", redes: joinSocials(values) } : {}),
    };
    const found: SignupErrors = validateSignup(kind, merged, consent);
    if (kind === "business" && !digits) found.telefono = "Teléfono: ingresa tu número de teléfono o WhatsApp.";
    else if (digits && isValidPhone(`${dial}${digits}`) === false) found.telefono = "Teléfono: el número no es válido para el país elegido; revisa los dígitos.";
    if (kind === "partner" && !countryIso) found.pais = "País: elige tu país en la lista.";
    if (!token) found.captcha = "Verificación de seguridad: espera a que se complete o marca la casilla.";
    setErrors(found);
    setFailure("");
    const first = FOCUS_ORDER.find((f) => found[f]);
    if (first) form.querySelector<HTMLElement>(`[name="${first === "redes" ? "red_instagram" : first}"]`)?.focus();
    if (Object.keys(found).length) return;

    setStatus("sending");
    const mutation = kind === "partner" ? "registerPartner" : "registerBusiness";
    try {
      await gql(
        `mutation($r:String!,$d:String!,$c:String){ ${mutation}(requestId:$r,dataJson:$d,captchaToken:$c) }`,
        { r: crypto.randomUUID(), d: JSON.stringify(signupPayload(Object.fromEntries(Object.entries(merged).filter(([k]) => !k.startsWith("red_"))))), c: token },
      );
      setStatus("done");
    } catch (error) {
      const message = error instanceof ApiError ? error.message : "";
      setFailure(
        SERVER_LINE.test(message)
          ? message
          : "Envío: no pudimos registrar tu solicitud. Tus datos siguen en el formulario; inténtalo de nuevo en unos minutos o escribe a hola@rutabrasil.co.",
      );
      // El token es de un solo uso: se crea un widget nuevo.
      setToken("");
      setCaptchaRound((n) => n + 1);
      setStatus("idle");
    }
  }

  if (status === "done") return <SignupSuccess ref={doneRef} kind={kind} />;

  const describe = (name: string) => ({
    id: `${kind}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${kind}-${name}-error` : undefined,
    className: `${inputClass} ${errors[name] ? "border-red-700" : "border-[#8a9c91]"}`,
  });

  const errorText = (name: string) =>
    errors[name] ? (
      <p id={`${kind}-${name}-error`} className="mt-1 text-sm font-semibold text-red-700">{errors[name]}</p>
    ) : null;

  const field = (name: string, label: string, control: ReactNode, wide = false) => (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={`${kind}-${name}`} className="mb-1 block text-sm font-bold text-ink">{label}</label>
      {control}
      {errorText(name)}
    </div>
  );

  const input = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, wide = false) =>
    field(name, label, <input {...props} {...describe(name)} value={values[name]} onChange={(e) => set(name, e.target.value)} />, wide);

  const phone = (label: string) => (
    <div className="[&>div]:mb-0">
      <PhoneField dial={dial} phone={digits} label={label} error={errors.telefono} onChange={changePhone} />
    </div>
  );

  const select = (name: string, label: string, options: ReadonlyArray<readonly [string, string]>, placeholder?: string) =>
    field(name, label, (
      <select {...describe(name)} value={values[name]} onChange={(e) => set(name, e.target.value)}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
      </select>
    ));

  return (
    <form onSubmit={submit} noValidate className="rounded-2xl border border-sand-dark bg-white p-5 sm:p-8">
      <p className="mb-5 text-sm text-muted">Los campos marcados como opcionales pueden quedar vacíos.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {kind === "partner" ? (
          <>
            {input("nombre", "Nombre", { autoComplete: "name" })}
            {input("email", "Correo", { type: "email", autoComplete: "email" })}
            {phone("Número de teléfono / WhatsApp (opcional)")}
            {field("pais", "País", <CountryField id="partner-pais" name="pais" value={countryIso} invalid={!!errors.pais} describedBy={errors.pais ? "partner-pais-error" : undefined} onChange={(c) => { setCountryIso(c); setCountryTouched(true); setErrors((e) => ({ ...e, pais: undefined })); }} />)}
            {select("tipoPerfil", "Tipo de perfil", PERFILES, "Elige tu perfil")}
            {input("audiencia", "Audiencia (opcional)", { placeholder: "Por ejemplo: viajeros de Chile" })}
            <fieldset className="sm:col-span-2" aria-describedby={errors.redes ? "partner-redes-error" : undefined}>
              <legend className="mb-1 text-sm font-bold text-ink">Redes sociales (ingresa al menos una)</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {SOCIALS.map(([key, label, hint]) => (
                  <div key={key}>
                    <label htmlFor={`partner-red_${key}`} className="mb-1 block text-xs font-semibold text-muted">{label}</label>
                    <input
                      id={`partner-red_${key}`}
                      name={`red_${key}`}
                      placeholder={hint}
                      maxLength={90}
                      value={values[`red_${key}`]}
                      onChange={(e) => { set(`red_${key}`, e.target.value); setErrors((x) => ({ ...x, redes: undefined })); }}
                      className={`${inputClass} ${errors.redes ? "border-red-700" : "border-[#8a9c91]"}`}
                    />
                  </div>
                ))}
              </div>
              {errorText("redes")}
            </fieldset>
          </>
        ) : (
          <>
            {input("nombre", "Nombre del negocio", { autoComplete: "organization" })}
            {input("contacto", "Persona de contacto", { autoComplete: "name" })}
            {input("email", "Correo", { type: "email", autoComplete: "email" })}
            {phone("Número de teléfono / WhatsApp")}
            {select("tipo", "Tipo de negocio", TIPOS, "Elige el tipo")}
            <div>
              {select(
                "destinoSlug",
                "Ciudad",
                (destinations ?? []).map((d) => [d.slug, d.estado ? `${d.nombre} (${d.estado})` : d.nombre] as const),
                destinations ? "Elige la ciudad" : listFailed ? "No se pudo cargar la lista" : "Cargando ciudades…",
              )}
              {listFailed && (
                <p role="alert" className="mt-1 text-sm text-red-700">
                  Ciudad: no pudimos cargar la lista.{" "}
                  <button type="button" className="cursor-pointer font-bold underline" onClick={() => { setListFailed(false); setListRound((n) => n + 1); }}>
                    Reintentar
                  </button>
                </p>
              )}
            </div>
            {input("direccion", "Dirección (opcional)", { autoComplete: "street-address" }, true)}
            {input("sitioWeb", "Sitio web (opcional)", { type: "url", placeholder: "https://" })}
            {input("redes", "Redes sociales (opcional)")}
            {select("plan", "Plan de interés (sin cobro)", PLANES.map((p) => [p.id, p.id === "BASIC" ? `${p.nombre}: gratis` : `${p.nombre}: ${p.precio} (propuesto)`] as const))}
          </>
        )}
        {field("mensaje", "Mensaje (opcional)", <textarea {...describe("mensaje")} rows={4} value={values.mensaje} onChange={(e) => set("mensaje", e.target.value)} />, true)}
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3 text-sm text-ink">
          <input
            type="checkbox"
            name="consent"
            checked={consent}
            onChange={(e) => { setConsent(e.target.checked); setErrors((x) => ({ ...x, consent: undefined })); }}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `${kind}-consent-error` : undefined}
            className="mt-1 h-5 w-5 shrink-0 accent-brand"
          />
          <span>
            Acepto el{" "}
            <Link href="/aviso-de-privacidad" target="_blank" className="font-bold underline">aviso de privacidad</Link>{" "}
            y los{" "}
            <Link href="/terminos-de-uso" target="_blank" className="font-bold underline">términos de uso</Link>.
          </span>
        </label>
        {errorText("consent")}
      </div>

      <div className="mt-4">
        <Turnstile key={captchaRound} onToken={setToken} />
        {!token && errorText("captcha")}
      </div>

      <PrivacyNotice className="mt-5" />

      {failure && (
        <p role="alert" className="mt-4 whitespace-pre-line rounded-lg border border-red-700 bg-red-50 p-3 text-sm font-semibold text-red-800">{failure}</p>
      )}

      <button type="submit" disabled={status === "sending"} className="mt-5 w-full cursor-pointer rounded-full bg-brand px-8 py-3 font-bold text-white transition-colors hover:bg-brand-dark disabled:cursor-wait disabled:opacity-60 sm:w-auto">
        {status === "sending" ? "Enviando…" : "Enviar solicitud"}
      </button>
    </form>
  );
}
