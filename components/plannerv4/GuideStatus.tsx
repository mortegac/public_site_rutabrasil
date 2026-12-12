import type { Save } from "./useSave";

export default function GuideStatus({ s }: { s: Save }) {
  return (
    <div aria-live="polite">
      {s.interest === "sending" && <p>Registrando tu interés…</p>}
      {s.interest === "done" && <p><b>Te avisaremos cuando esté disponible.</b></p>}
      {s.interest === "error" && (
        <p className="guide-error">
          No pudimos registrar tu interés en la guía. <button type="button" className="btn small" onClick={s.retryGuide}>Reintentar</button>
        </p>
      )}
    </div>
  );
}
