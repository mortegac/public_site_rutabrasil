import type { Contact, FieldErrors } from "@/lib/plannerv2/types";
import PhoneField from "./PhoneField";
import Turnstile from "./Turnstile";
import { ErrorText, TextField } from "./ui";

interface Props {
  contact: Contact;
  update: (patch: Partial<Contact>) => void;
  errors: FieldErrors;
}

export function EmailStep({ contact, update, errors }: Props) {
  return (
    <>
      <p className="mb-4 text-muted">Te enviaremos el itinerario a tu correo para que puedas volver a consultarlo.</p>
      <TextField id="email" label="Correo electrónico" type="email" autoComplete="email" maxLength={254} placeholder="persona@correo.com"
        value={contact.email} error={errors.email} onChange={(e) => update({ email: e.target.value })} />
    </>
  );
}

export function NameStep({ contact, update, errors }: Props) {
  return (
    <>
      <p className="mb-4 text-muted">Así personalizamos tu experiencia.</p>
      <TextField id="name" label="Nombre" autoComplete="name" maxLength={80} value={contact.name} error={errors.name}
        onChange={(e) => update({ name: e.target.value })} />
    </>
  );
}

export function PhoneStep({ contact, update, errors, onToken }: Props & { onToken: (token: string) => void }) {
  const check = (key: "consent" | "marketing", label: string) => (
    <label className="mb-2 flex min-h-11 cursor-pointer items-start gap-3 text-sm text-ink">
      <input type="checkbox" checked={contact[key]} onChange={(e) => update({ [key]: e.target.checked })}
        aria-invalid={key === "consent" && !!errors.consent} className="mt-0.5 size-5 shrink-0 accent-brand" />
      <span>{label}</span>
    </label>
  );
  return (
    <>
      <PhoneField dial={contact.dial} phone={contact.phone} error={errors.phone} onChange={update} />
      {check("consent", "Acepto que guarden mis datos y mi viaje y me envíen mi itinerario (obligatorio).")}
      <ErrorText>{errors.consent}</ErrorText>
      {check("marketing", "Quiero recibir novedades y ofertas de RutaBrasil (opcional).")}
      <div className="mt-3">
        <Turnstile onToken={onToken} />
        <ErrorText>{errors.captcha}</ErrorText>
      </div>
    </>
  );
}
