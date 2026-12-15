"use client";

import { useEffect, useRef, useSyncExternalStore, type FormEvent } from "react";
import PrivacyNotice from "@/components/ui/PrivacyNotice";
import { STEP, STEP_TITLES } from "@/lib/plannerv2/types";
import { EmailStep, NameStep, PhoneStep } from "./ContactSteps";
import DestinationStep from "./DestinationStep";
import Hero from "./Hero";
import OriginStep from "./OriginStep";
import PreviewStep from "./PreviewStep";
import Summary from "./Summary";
import Toast from "./Toast";
import TripResult from "./TripResult";
import { GroupStep, StyleStep } from "./TripSteps";
import { usePlanner } from "./usePlanner";
import { ErrorText, Icon, btnGhost, btnPrimary } from "./ui";

const subscribe = () => () => {};

/** Solo en el navegador: el borrador vive en localStorage y las fechas dependen del visitante. */
export default function PlannerApp() {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  if (mounted) return <Planner />;
  return (
    <>
      <Hero compact={false} />
      <p className="py-8 text-center text-muted">Cargando el planificador…</p>
      <noscript><p className="text-center">Activa JavaScript para usar el planificador.</p></noscript>
    </>
  );
}

function Planner() {
  const p = usePlanner();
  const { step, errors, result, sending } = p;
  const view = result ? "result" : sending ? "sending" : String(step);
  const shown = useRef(view);
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shown.current === view) return;
    shown.current = view;
    top.current?.scrollIntoView({ block: "start", behavior: "instant" });
    document.getElementById("step-title")?.focus({ preventScroll: true });
  }, [view]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    p.next();
  };
  const stepProps = { prefs: p.prefs, update: p.update, errors };
  const contactProps = { contact: p.contact, update: p.updateContact, errors };

  return (
    <>
      <Hero compact={step > 0 || !!result} />
      <div ref={top} className="grid scroll-mt-3 gap-4 lg:grid-cols-[3fr_2fr] lg:gap-6">
        <div className="min-w-0 lg:contents">
          <Summary prefs={p.prefs} plan={p.plan} rate={p.rate.data ?? null} budget={p.budget} tariffs={p.tariffs} />
        </div>
        <section className="min-w-0 rounded-2xl border border-brand/10 bg-white/70 p-3 sm:p-6 lg:order-first lg:row-start-1 lg:col-start-1">
          {result ? (
            <TripResult tripId={result.tripId} prefs={p.prefs} initialPlan={result.plan} rate={p.rate} notify={p.notify} onReset={p.reset} />
          ) : sending ? (
            <div role="status" className="py-12 text-center">
              <h2 id="step-title" tabIndex={-1} className="text-2xl! font-extrabold text-brand">Estamos diseñando tu aventura</h2>
              <progress className="w-full max-w-xs accent-teal" aria-label="Guardando tu viaje" />
              <p className="text-muted">Esto puede tardar unos segundos. No cierres la página.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <p className="text-xs font-bold uppercase tracking-widest text-teal">Paso {step + 1} de {STEP_TITLES.length}</p>
              <div role="progressbar" aria-label="Progreso del planificador" aria-valuemin={1} aria-valuemax={STEP_TITLES.length} aria-valuenow={step + 1}
                className="my-2 h-2 overflow-hidden rounded-full bg-brand-light">
                <div className="h-full bg-teal transition-[width] motion-reduce:transition-none" style={{ width: `${((step + 1) / STEP_TITLES.length) * 100}%` }} />
              </div>
              <h2 id="step-title" tabIndex={-1} className="mt-4! mb-4! text-2xl! font-extrabold text-brand">{STEP_TITLES[step]}</h2>

              {step === STEP.origin && <OriginStep {...stepProps} />}
              {step === STEP.destination && <DestinationStep {...stepProps} destinations={p.destinations} onPick={p.pick} />}
              {step === STEP.group && <GroupStep {...stepProps} today={p.today} />}
              {step === STEP.style && <StyleStep {...stepProps} />}
              {step === STEP.preview && <PreviewStep prefs={p.prefs} plan={p.plan} places={p.places} rate={p.rate.data ?? null} />}
              {step === STEP.email && <EmailStep {...contactProps} />}
              {step === STEP.name && <NameStep {...contactProps} />}
              {step === STEP.phone && <PhoneStep {...contactProps} onToken={p.setToken} />}
              {step >= STEP.email && <PrivacyNotice className="mt-4" />}
              <ErrorText>{errors.preview}</ErrorText>

              <div className="sticky bottom-0 z-10 -mx-3 mt-4 flex gap-2 border-t border-brand/10 bg-cream p-3 sm:-mx-6 sm:px-6">
                {step > 0 && (
                  <button type="button" className={`${btnGhost} inline-flex items-center gap-2`} onClick={p.back}>
                    <Icon name="left" />Atrás
                  </button>
                )}
                <button type="submit" className={`${btnPrimary} ml-auto inline-flex items-center justify-center gap-2 ${step === 0 ? "w-full" : ""}`}>
                  {step === 0 ? "Comenzar mi aventura" : step === STEP.preview ? "Guardar mi aventura" : step === STEP.phone ? "Generar mi viaje" : "Continuar"}
                  <Icon name="right" />
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
      <Toast message={p.toast} onDone={p.clearToast} />
    </>
  );
}
