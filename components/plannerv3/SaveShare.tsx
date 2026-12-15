import type { FormEvent } from "react";
import PrivacyNotice from "@/components/ui/PrivacyNotice";
import { emailLimitMessage } from "@/lib/plannerv2/api";
import { tripPath } from "@/lib/plannerv2/format";
import { track } from "@/lib/plannerv3/analytics";
import PhoneField from "../plannerv2/PhoneField";
import Turnstile from "../plannerv2/Turnstile";
import type { Planner } from "./usePlanner";
import { EMAIL_RE, useShare } from "./useShare";

export default function SaveShare({ p }: { p: Planner }) {
  const s = useShare(p);
  const showForm = !s.saved || (s.changed && s.reopened);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!EMAIL_RE.test(s.email.trim())) e.currentTarget.querySelector("input")?.focus();
    void s.save();
  };
  const err = (field: string) => (s.error?.field === field ? s.error.message : "");

  return (
    <section className="card" aria-labelledby="pv3-h3">
      <div className="step"><span className="n">3</span><h2 id="pv3-h3">Guarda y comparte</h2><small>Opcional</small></div>

      {s.saved && (
        <div className="done" role="status">
          <b>Viaje guardado</b>
          <p>{s.saved.limited ? emailLimitMessage(s.saved.email) : `Guardamos tu viaje. Te enviaremos el itinerario a ${s.saved.email} (máximo 3 correos al día); revisa también spam.`}</p>
          <p>
            <a href={tripPath(s.saved.tripId)} target="_blank" rel="noopener noreferrer">Ver mi viaje guardado</a>
            {" "}(la página puede tardar unos segundos en aparecer).
          </p>
          {s.changed && !s.reopened && (
            <>
              <p>Cambiaste tu viaje desde que lo guardaste.</p>
              <button type="button" className="btn primary" onClick={s.reopen}>Guardar los cambios</button>
            </>
          )}
        </div>
      )}

      {showForm && (
        <form noValidate onSubmit={submit}>
          <p className="intro">Guarda este viaje para retomarlo desde cualquier dispositivo. Solo pedimos un correo.</p>
          <label htmlFor="pv3-email">Correo</label>
          <input id="pv3-email" className="search" type="email" inputMode="email" autoComplete="email" placeholder="nombre@correo.com"
            value={s.email} onChange={(e) => s.setEmail(e.target.value)} onFocus={() => track("save_started")}
            aria-invalid={!!err("email")} aria-describedby="pv3-email-error" />
          <p id="pv3-email-error" className="hint err" role="alert">{err("email")}</p>
          <label className="check">
            <input type="checkbox" checked={s.marketing} onChange={(e) => s.setMarketing(e.target.checked)} />
            Quiero recibir novedades y ofertas de viaje (opcional)
          </label>
          <div className="captcha"><Turnstile key={s.attempt} onToken={s.setToken} /></div>
          <p className="hint err" role="alert">{err("captcha") || err("form")}</p>
          <PrivacyNotice className="mb-3" />
          <button type="submit" className="btn primary" disabled={s.sending || !s.ready}>{s.sending ? "Guardando…" : "Guardar mi viaje"}</button>
          <p className="hint">Al guardar aceptas que almacenemos tu correo, tu viaje y tu teléfono (si lo escribes) para enviarte el itinerario.</p>
        </form>
      )}

      <div className="share">
        <h3>Planifica con tu grupo</h3>
        <p className="hint">
          Comparte el enlace por WhatsApp o cópialo. El teléfono es opcional: sirve para enviar por WhatsApp y, si lo escribes, se guarda junto con tu viaje al pulsar «Guardar mi viaje».
        </p>
        <div className="pv3-phone">
          <PhoneField dial={s.dial} phone={s.phone} error={err("phone")} onChange={s.setPhoneField} />
        </div>
        <div className="saverow">
          <button type="button" className="btn ghost" disabled={!s.ready} onClick={s.whatsapp}>Enviar por WhatsApp</button>
          <button type="button" className="btn ghost" disabled={!s.ready} onClick={s.copy}>Copiar enlace</button>
        </div>
        <p className="hint" aria-live="polite">
          {s.message.text}
          {s.message.link && <> <a className="sharelink" href={s.message.link} target="_blank" rel="noopener noreferrer">{s.message.link}</a></>}
        </p>
      </div>
    </section>
  );
}
