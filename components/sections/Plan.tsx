import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";
import Button from "@/components/ui/Button";
import { PLAN_FAQS } from "@/lib/destinations";

export default function Plan() {
  return (
    <section
      id="preguntas"
      className="max-w-[1440px] mx-auto px-[5%] py-20"
      aria-labelledby="plan-title"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-16 items-start">
        {/* Left */}
        <div className="lg:sticky lg:top-24">
          <Eyebrow>Dudas frecuentes</Eyebrow>
          <Heading as="h2" id="plan-title">
            Respuestas antes de que las preguntes.
          </Heading>
          <p className="text-muted mt-4 leading-relaxed">
            Recuerda siempre verificar con fuentes oficiales.
          </p>
          <Button href="#presupuesto" variant="primary" className="mt-8">
            Calcula tu presupuesto →
          </Button>
        </div>

        {/* FAQ accordion */}
        <div className="space-y-3">
          {PLAN_FAQS.map((faq, i) => (
            <details
              key={i}
              className="group bg-white border border-[#e2e6df] rounded-[12px] overflow-hidden"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer p-5 font-heading font-semibold text-[16px] text-ink list-none select-none hover:bg-[#f7f9f5] transition-colors">
                <span>{faq.q}</span>
                <span
                  className="text-teal font-bold text-xl shrink-0 group-open:rotate-45 transition-transform"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-muted text-sm leading-relaxed border-t border-[#f0f3ee] pt-4">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
