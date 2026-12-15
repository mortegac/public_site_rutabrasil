import { useEffect, useRef, type FormEvent } from "react";
import PrivacyNotice from "@/components/ui/PrivacyNotice";
import { emailLimitMessage } from "@/lib/plannerv2/api";
import { tripPath } from "@/lib/plannerv2/format";
import PhoneField from "../plannerv2/PhoneField";
import Turnstile from "../plannerv2/Turnstile";
import { ErrorLine } from "./fields";
import GuideStatus from "./GuideStatus";
import type { Save } from "./useSave";

const TITLES = {
  1: "¿A qué correo enviamos tu viaje?",
  2: "¿Cómo te llamas? (opcional)",
  3: "¿Quieres indicar tu WhatsApp? (opcional)",
} as const;

export default function SaveDialog({ s }: { s: Save }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const err = (field: string) => (s.error?.field === field ? s.error.message : "");

  useEffect(() => {
    const d = dialog.current;
    if (s.open && !d?.open) d?.showModal();
    if (!s.open && d?.open) d.close();
  }, [s.open]);

  useEffect(() => {
    if (s.open) dialog.current?.querySelector<HTMLElement>("input, .done-title")?.focus();
  }, [s.open, s.step, s.done]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    s.next();
  };

  return (
    <dialog ref={dialog} onClose={s.close} aria-labelledby="pv4-dialog-title">
      {s.open && s.done && s.saved && (
        <div>
          <h2 id="pv4-dialog-title" className="done-title" tabIndex={-1}>Tu viaje quedó guardado</h2>
          <p role="status">{s.saved.limited ? emailLimitMessage(s.saved.email) : `Te enviaremos el itinerario a ${s.saved.email}. Revisa también la carpeta de spam.`}</p>
          <p>
            <a href={tripPath(s.saved.tripId)} target="_blank" rel="noopener noreferrer">Ver mi viaje guardado</a>
            {" "}(la página puede tardar unos segundos en aparecer).
          </p>
          <GuideStatus s={s} />
          <button type="button" className="btn primary wide" onClick={s.close}>Cerrar</button>
        </div>
      )}
      {s.open && !s.done && (
        <form noValidate onSubmit={submit}>
          <div className="eyebrow">PASO {s.step} DE 3</div>
          <h2 id="pv4-dialog-title">{TITLES[s.step]}</h2>
          {s.step === 1 && (
            <>
              <label htmlFor="pv4-email">Correo electrónico</label>
              <input id="pv4-email" className="ctl" type="email" inputMode="email" autoComplete="email" placeholder="nombre@correo.com"
                value={s.email} onChange={(e) => s.setEmail(e.target.value)} aria-invalid={!!err("email")} aria-describedby="pv4-email-error" />
              <ErrorLine id="pv4-email-error">{err("email")}</ErrorLine>
            </>
          )}
          {s.step === 2 && (
            <>
              <label htmlFor="pv4-name">Nombre</label>
              <input id="pv4-name" className="ctl" autoComplete="name" value={s.name} onChange={(e) => s.setName(e.target.value)}
                aria-invalid={!!err("name")} aria-describedby="pv4-name-error" />
              <ErrorLine id="pv4-name-error">{err("name")}</ErrorLine>
            </>
          )}
          {s.step === 3 && (
            <>
              <PhoneField dial={s.dial} phone={s.phone} error={err("phone")} onChange={s.setPhoneField} />
              <label className="check">
                <input type="checkbox" checked={s.marketing} onChange={(e) => s.setMarketing(e.target.checked)} />
                <span>Quiero recibir novedades y ofertas comerciales (opcional)</span>
              </label>
              <Turnstile key={s.attempt} onToken={s.setToken} />
              <ErrorLine id="pv4-captcha-error">{err("captcha") || err("form")}</ErrorLine>
              <p className="help">Al guardar aceptas que almacenemos tus datos y tu viaje para enviarte el itinerario.</p>
            </>
          )}
          <PrivacyNotice className="mb-3" />
          <div className="row">
            <button type="button" className="btn" onClick={s.close}>Cerrar</button>
            {s.step > 1 && <button type="button" className="btn" disabled={s.sending} onClick={() => s.go(s.step === 3 ? 2 : 1)}>Atrás</button>}
            <button type="submit" className="btn primary" disabled={s.sending}>
              {s.step < 3 ? "Continuar" : s.sending ? "Guardando…" : "Guardar mi viaje"}
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
