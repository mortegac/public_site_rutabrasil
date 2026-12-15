"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Turnstile from "@/components/plannerv2/Turnstile";
import { ApiError, fetchDestinations, gql, type DestinationSummary } from "@/lib/plannerv2/api";
import {
  PERFILES, PLANES, TIPOS, signupPayload, validateSignup,
  type BusinessType, type SignupErrors, type SignupKind, type SignupValues,
} from "@/lib/signup";

const PARTNER_FIELDS = ["nombre", "email", "telefono", "pais", "tipoPerfil", "redes", "audiencia", "mensaje"];
const BUSINESS_FIELDS = ["nombre", "contacto", "email", "telefono", "tipo", "destinoSlug", "direccion", "sitioWeb", "redes", "mensaje", "plan"];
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

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const found: SignupErrors = validateSignup(kind, values, consent);
    if (!token) found.captcha = "Verificación de seguridad: espera a que se complete o marca la casilla.";
    setErrors(found);
    setFailure("");
    const first = [...fields, "consent"].find((f) => found[f]);
    if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    if (Object.keys(found).length) return;

    setStatus("sending");
    const mutation = kind === "partner" ? "registerPartner" : "registerBusiness";
    try {
      await gql(
        `mutation($r:String!,$d:String!,$c:String){ ${mutation}(requestId:$r,dataJson:$d,captchaToken:$c) }`,
        { r: crypto.randomUUID(), d: JSON.stringify(signupPayload(values)), c: token },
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

  if (status === "done") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="rounded-2xl border border-sand-dark bg-white p-6 text-ink">
        <h3 className="font-heading font-bold !mb-2">Recibimos tu solicitud</h3>
        <p>La revisaremos manualmente. No se envía un correo automático de confirmación y todavía no se crea ninguna cuenta, enlace ni cobro.</p>
      </div>
    );
  }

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
            {input("telefono", "Teléfono (opcional)", { type: "tel", autoComplete: "tel", placeholder: "+56 9 1234 5678" })}
            {input("pais", "País", { autoComplete: "country-name" })}
            {select("tipoPerfil", "Tipo de perfil", PERFILES, "Elige tu perfil")}
            {input("audiencia", "Audiencia (opcional)", { placeholder: "Por ejemplo: viajeros de Chile" })}
            {input("redes", "Redes sociales (opcional)", { placeholder: "Usuarios o enlaces" }, true)}
          </>
        ) : (
          <>
            {input("nombre", "Nombre del negocio", { autoComplete: "organization" })}
            {input("contacto", "Persona de contacto", { autoComplete: "name" })}
            {input("email", "Correo", { type: "email", autoComplete: "email" })}
            {input("telefono", "Teléfono", { type: "tel", autoComplete: "tel", placeholder: "+55 21 99999-0000" })}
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
            <Link href="/aviso-de-privacidade" target="_blank" className="font-bold underline">aviso de privacidad</Link>{" "}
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

      {failure && (
        <p role="alert" className="mt-4 whitespace-pre-line rounded-lg border border-red-700 bg-red-50 p-3 text-sm font-semibold text-red-800">{failure}</p>
      )}

      <button type="submit" disabled={status === "sending"} className="mt-5 w-full cursor-pointer rounded-full bg-brand px-8 py-3 font-bold text-white transition-colors hover:bg-brand-dark disabled:cursor-wait disabled:opacity-60 sm:w-auto">
        {status === "sending" ? "Enviando…" : "Enviar solicitud"}
      </button>
    </form>
  );
}
