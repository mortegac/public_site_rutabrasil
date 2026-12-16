import PlannerLink from '@/components/planner/PlannerLink';
import { infoHref, isHandoffOn } from '@/lib/plannerLinks';

const TOOLS = [
  {
    product: 'RutaBudget',
    title: '¿Cuánto voy a gastar?',
    desc: 'Calcula alojamiento, comida y transporte.',
    icon: 'wallet',
    href: '/plannerv2',
  },
  {
    product: 'RutaPlanner',
    title: 'Crear mi ruta',
    desc: 'Organiza tus días según tus intereses.',
    icon: 'map',
    href: '/plannerv2',
    planner: true,
  },
  {
    product: 'RutaPay',
    title: 'Pagar con Pix',
    desc: 'Entiende comisiones y alternativas de pago.',
    icon: 'grid4',
    href: '#pagos',
  },
  {
    product: 'RutaAuto',
    title: 'Viajar en auto',
    desc: 'Prepara rutas, peajes y fronteras.',
    icon: 'car',
    href: '#auto',
  },
  {
    product: 'Conectividad',
    title: 'Tener internet',
    desc: 'Compara criterios para elegir SIM o eSIM.',
    icon: 'phone',
    href: '#conectividad',
  },
  {
    product: 'RutaLiving',
    title: 'Mudarse a Brasil',
    desc: 'Planifica tus primeros pasos.',
    icon: 'house',
    href: '#vivir-en-brasil',
  },
];

function IconWallet() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
      <circle cx="17" cy="15" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconMap() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
      <line x1="9" y1="3" x2="9" y2="18" />
      <line x1="15" y1="6" x2="15" y2="21" />
    </svg>
  );
}

function IconGrid4() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="8" height="8" rx="1" />
      <rect x="13" y="3" width="8" height="8" rx="1" />
      <rect x="3" y="13" width="8" height="8" rx="1" />
      <rect x="13" y="13" width="8" height="8" rx="1" />
    </svg>
  );
}

function IconCar() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 17H3v-5l2-5h14l2 5v5h-2" />
      <circle cx="7.5" cy="17" r="1.5" />
      <circle cx="16.5" cy="17" r="1.5" />
      <line x1="9" y1="17" x2="15" y2="17" />
      <path d="M5 12h14" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="7" y="2" width="10" height="20" rx="2" />
      <line x1="12" y1="18" x2="12" y2="18.01" strokeWidth="2" />
    </svg>
  );
}

function IconHouse() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12L12 3l9 9" />
      <path d="M9 21V12h6v9" />
      <path d="M5 10v11h14V10" />
    </svg>
  );
}

function ToolIcon({ icon }: { icon: string }) {
  switch (icon) {
    case 'wallet': return <IconWallet />;
    case 'map':    return <IconMap />;
    case 'grid4':  return <IconGrid4 />;
    case 'car':    return <IconCar />;
    case 'phone':  return <IconPhone />;
    case 'house':  return <IconHouse />;
    default:       return null;
  }
}

export default function SolutionsSection() {
  return (
    <section>
      {/* Tools grid */}
      <div className="bg-white md:pt-[122px]">
        <div className="max-w-[1440px] mx-auto px-[5%] py-16">
          {/* Header row */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-8 mb-10">
            <div>
              <p className="text-teal text-xs font-bold tracking-widest uppercase mb-2">
                SOLUCIONES PARA VIAJEROS
              </p>
              <h2
                className="font-heading font-extrabold text-ink"
                style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}
              >
                ¿Qué necesitas resolver?
              </h2>
            </div>
            <p className="text-muted text-sm max-w-xs text-right hidden md:block">
              Menos horas buscando información. Más tiempo disfrutando Brasil.
            </p>
          </div>

          {/* Cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TOOLS.map((tool) => {
              const cardCls = "bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md transition-shadow cursor-pointer no-underline block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal";
              const isPlanner = 'planner' in tool && isHandoffOn();
              const content = (
                <>
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-[#e8f3ee] flex items-center justify-center mb-4 text-teal">
                  <ToolIcon icon={tool.icon} />
                </div>

                {/* Product name */}
                <p className="text-xs text-muted mb-1">{tool.product}</p>

                {/* Title */}
                <h3 className="font-heading font-bold text-ink text-[18px] mb-2">{tool.title}</h3>

                {/* Description */}
                <p className="text-muted text-sm mb-4">{tool.desc}</p>

                {/* CTA */}
                <span className="text-brand font-semibold text-sm">{isPlanner ? 'Conoce RutaPlanner →' : 'Explorar →'}</span>
                </>
              );
              return isPlanner ? (
                <PlannerLink key={tool.product} href={infoHref()} placement="tools_card" intent="discover" className={cardCls}>{content}</PlannerLink>
              ) : (
                <a key={tool.product} href={tool.href} className={cardCls}>{content}</a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
