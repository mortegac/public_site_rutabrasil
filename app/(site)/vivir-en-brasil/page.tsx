import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import WaveDivider from "@/components/ui/WaveDivider";

export const metadata: Metadata = {
  title: "Vivir en Brasil — RutaLiving",
  description:
    "Orientación para mudarte a Brasil: costos de vida por ciudad, visas y residencia, y los pasos para organizar tu mudanza desde Latinoamérica.",
  alternates: { canonical: "/vivir-en-brasil" },
};

const CIUDADES = [
  { nombre: "Florianópolis", perfil: "Calidad de vida, playas y tecnología", costo: "Medio-alto", nota: "La favorita de nómades y familias; segura y con naturaleza." },
  { nombre: "São Paulo", perfil: "Oportunidades laborales y cultura", costo: "Alto", nota: "La capital económica: empleo, servicios y vida urbana intensa." },
  { nombre: "Río de Janeiro", perfil: "Estilo de vida y playa urbana", costo: "Medio-alto", nota: "Mar y montaña en la ciudad; evalúa bien el barrio." },
  { nombre: "Curitiba", perfil: "Orden, clima templado y planificación", costo: "Medio", nota: "Una de las ciudades mejor organizadas de Brasil." },
  { nombre: "Balneário Camboriú", perfil: "Playa y crecimiento inmobiliario", costo: "Medio-alto", nota: "Skyline moderno, popular entre argentinos y paraguayos." },
  { nombre: "Belo Horizonte", perfil: "Costo más bajo e interior", costo: "Medio-bajo", nota: "Buena relación calidad-precio y gastronomía minera." },
];

const PASOS = [
  { n: 1, t: "Define tu tipo de residencia", d: "Visa de trabajo, estudio, inversión, jubilado (aposentado) o reunificación familiar. Cada una tiene requisitos y plazos distintos ante la Policía Federal." },
  { n: 2, t: "Estima tu costo de vida real", d: "Alquiler, salud (plano de saúde o SUS), transporte, alimentación y colegios. Varía mucho entre capital e interior." },
  { n: 3, t: "Trámites base", d: "CPF (identificación fiscal, se puede sacar antes de viajar), apertura de cuenta bancaria, y luego el RNM (registro de migrante)." },
  { n: 4, t: "Elige ciudad y barrio", d: "Prioriza seguridad, cercanía al trabajo/colegio y transporte. Alquila unos meses antes de comprar." },
  { n: 5, t: "Salud y educación", d: "Compara planos de saúde privados; el SUS es gratuito y universal. Investiga colegios si viajas con niños." },
  { n: 6, t: "Red y comunidad", d: "Conéctate con comunidades de latinos ya instalados; aceleran cada trámite y la adaptación." },
];

export default function VivirEnBrasilPage() {
  return (
    <>
      <Navbar />
      <main className="bg-cream">
        {/* Hero */}
        <section className="relative w-full">
          {/* Fondo: Florianópolis con degradado a verde a la izquierda (la imagen ya lo trae). */}
          <Image
            src="/header-floripa-woman.png"
            alt=""
            aria-hidden="true"
            fill
            priority
            sizes="(max-width: 768px) 2100px, 100vw"
            className="object-cover object-[78%_50%] md:object-center"
          />
          <div className="relative z-10 max-w-[1100px] mx-auto px-[5%] pt-[150px] pb-24">
            <div className="relative max-w-[640px]">
              {/* Solo en móvil: cuadro verde difuminado tras el texto para que se lea sobre la foto. */}
              <div className="absolute -inset-x-6 -inset-y-5 rounded-[2rem] bg-brand/85 blur-lg md:hidden" aria-hidden="true" />
              <p className="relative text-gold text-xs font-bold tracking-[2px] uppercase mb-2">RUTALIVING</p>
              <h1 className="relative font-heading font-extrabold text-white text-4xl md:text-5xl leading-tight">
                ¿Y si Brasil fuera tu próximo hogar?
              </h1>
              <p className="relative text-white/90 text-lg mt-3 max-w-[480px]">
                Costos de vida, ciudades y los pasos para organizar tu mudanza, en español y sin rodeos.
              </p>
            </div>
          </div>
          <WaveDivider fill="#fffdf8" />
        </section>

        <div className="max-w-[1100px] mx-auto px-[5%] py-14">
          <p className="text-ink text-[17px] leading-relaxed max-w-[760px] mb-12">
            Mudarse a Brasil es más accesible de lo que parece para quien viene de Latinoamérica, pero conviene
            planificarlo. Reunimos una orientación práctica para empezar: cuánto cuesta vivir según la ciudad, qué
            vías de residencia existen y en qué orden conviene hacer los trámites.
            <span className="block text-sm text-muted mt-3">
              Orientación general e informativa; no reemplaza asesoría migratoria o legal.
            </span>
          </p>

          {/* Ciudades */}
          <section className="mb-14">
            <h2 className="font-heading font-extrabold text-ink text-2xl mb-6">Dónde vivir · ciudades y costo</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {CIUDADES.map((c) => (
                <article key={c.nombre} className="bg-white rounded-xl border border-[#efe7d2] p-5">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="font-heading font-bold text-ink text-lg">{c.nombre}</h3>
                    <span className="text-[10px] font-bold uppercase tracking-wide text-teal bg-[#e6f4f3] px-2 py-1 rounded-full shrink-0">{c.costo}</span>
                  </div>
                  <p className="text-brand font-semibold text-sm mb-2">{c.perfil}</p>
                  <p className="text-muted text-sm leading-snug">{c.nota}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Pasos */}
          <section className="mb-14">
            <h2 className="font-heading font-extrabold text-ink text-2xl mb-6">Pasos para organizar tu mudanza</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PASOS.map((p) => (
                <div key={p.n} className="bg-white rounded-xl border border-[#efe7d2] p-5 flex gap-4">
                  <span className="shrink-0 w-9 h-9 rounded-full bg-brand text-white font-bold flex items-center justify-center">{p.n}</span>
                  <div>
                    <h3 className="font-heading font-bold text-ink text-[16px] mb-1">{p.t}</h3>
                    <p className="text-muted text-sm leading-snug">{p.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <div className="bg-brand rounded-2xl p-8 text-center">
            <h2 className="font-heading font-extrabold text-white text-2xl mb-2">Primero conoce Brasil viajando</h2>
            <p className="text-brand-light mb-5 max-w-[560px] mx-auto">
              Antes de mudarte, recorre los destinos y estima costos reales. Arma tu viaje de exploración gratis.
            </p>
            <Link href="/plannerv2" className="inline-block bg-gold text-brand font-bold rounded-full px-8 py-3 no-underline hover:brightness-95 transition">
              Crear mi ruta →
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
