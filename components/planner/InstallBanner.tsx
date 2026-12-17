import PlannerLink from "@/components/planner/PlannerLink";
import { plannerInstallUrl } from "@/lib/plannerUrls";

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </svg>
  );
}

/** Franja de ancho completo para instalar la PWA RutaPlanner (la hoja de instalación vive en la PWA). */
export default function InstallBanner() {
  return (
    <section className="bg-brand text-white border-t border-white/15" aria-labelledby="install-title">
      <div className="max-w-[1200px] mx-auto px-[5%] py-6 flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-8">
        <div className="flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element -- logo con fondo crema, tamaño fijo */}
          <img src="/logo-rutaplanner.png" alt="" width={112} height={35} className="h-auto w-[96px] shrink-0 rounded-xl bg-cream p-1.5 md:w-[112px]" />
          <div>
            <h2 id="install-title" className="font-heading font-extrabold !text-white !text-[clamp(18px,2.4vw,24px)] leading-tight mb-1">Lleva RutaPlanner en tu bolsillo</h2>
            <p className="text-white/85 text-sm leading-relaxed">Instala la app y úsala incluso sin conexión cuando estés en la ruta.</p>
          </div>
        </div>
        <PlannerLink
          href={plannerInstallUrl()}
          placement="planner_landing"
          intent="install"
          className="inline-flex w-full md:w-auto shrink-0 items-center justify-center gap-2 rounded-full bg-cream px-7 py-3 font-bold text-brand hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <PhoneIcon />Instalar la app
        </PlannerLink>
      </div>
    </section>
  );
}
