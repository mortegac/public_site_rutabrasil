import ToolsGrid from './ToolsGrid';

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

          <ToolsGrid />
        </div>
      </div>
    </section>
  );
}
