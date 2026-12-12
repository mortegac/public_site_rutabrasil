import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "RutaBusiness · RutaPartners — Programa comercial",
  description:
    "Conecta tu negocio turístico en Brasil con viajeros de Latinoamérica. Alianzas para proveedores, guías y colaboradores de RutaBrasil.",
  alternates: { canonical: "/partners" },
};

const PERFILES = [
  { t: "Negocios turísticos en Brasil", d: "Posadas, operadores de tours, transporte y experiencias que quieran llegar a viajeros de Chile, Argentina y el resto de Latinoamérica." },
  { t: "Guías y colaboradores", d: "Creadores de contenido, guías locales y asesores que aporten valor a la comunidad y al catálogo de RutaBrasil." },
  { t: "Alianzas de datos", d: "Plataformas que quieran integrar presupuestos, destinos o conversión de moneda vía nuestra API." },
];

const BENEFICIOS = [
  "Presencia ante viajeros con alta intención de compra, ya planificando su viaje.",
  "Aparición en el catálogo y en los itinerarios del RutaPlanner.",
  "Modelo transparente: precios referenciales y fuentes trazadas.",
  "Captación directa a través de la comunidad y los canales de RutaBrasil.",
];

export default function PartnersPage() {
  return (
    <>
      <Navbar />
      <main className="bg-cream">
        {/* Hero */}
        <section className="bg-brand text-white">
          <div className="max-w-[1100px] mx-auto px-[5%] py-20">
            <p className="text-gold text-xs font-bold tracking-[2px] uppercase mb-3">RUTABUSINESS · RUTAPARTNERS</p>
            <h1 className="font-heading font-extrabold text-4xl md:text-5xl leading-tight max-w-[720px]">
              Conecta con viajeros de Latinoamérica.
            </h1>
            <p className="text-brand-light text-lg mt-4 max-w-[640px]">
              Si tienes un negocio turístico en Brasil o quieres colaborar con RutaBrasil, esta es nuestra propuesta
              comercial. La red de proveedores está en desarrollo: súmate temprano.
            </p>
            <a
              href="https://wa.me/56999398171?text=Hola%2C%20quiero%20conocer%20el%20programa%20RutaPartners"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-7 bg-gold text-brand font-bold rounded-full px-8 py-3 no-underline hover:brightness-95 transition"
            >
              Hablar por WhatsApp →
            </a>
          </div>
        </section>

        <div className="max-w-[1100px] mx-auto px-[5%] py-14">
          {/* Perfiles */}
          <section className="mb-14">
            <h2 className="font-heading font-extrabold text-ink text-2xl mb-6">¿Para quién es?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PERFILES.map((p) => (
                <article key={p.t} className="bg-white rounded-xl border border-[#efe7d2] p-6">
                  <h3 className="font-heading font-bold text-ink text-lg mb-2">{p.t}</h3>
                  <p className="text-muted text-sm leading-snug">{p.d}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Beneficios */}
          <section className="mb-14">
            <h2 className="font-heading font-extrabold text-ink text-2xl mb-6">Qué ofrecemos</h2>
            <ul className="bg-white rounded-xl border border-[#efe7d2] p-6 flex flex-col gap-3 max-w-[760px]">
              {BENEFICIOS.map((b) => (
                <li key={b} className="flex items-start gap-3 text-ink text-[15px]">
                  <span className="text-teal font-bold mt-0.5">✓</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted mt-3">
              Los planes comerciales están en validación; no se promocionan como operativos hasta confirmar disponibilidad.
            </p>
          </section>

          {/* CTA */}
          <div className="bg-[#e8f3ee] rounded-2xl p-8 text-center">
            <h2 className="font-heading font-extrabold text-ink text-2xl mb-2">¿Sumamos tu negocio al mapa?</h2>
            <p className="text-muted mb-5 max-w-[560px] mx-auto">
              Cuéntanos qué ofreces y te contactamos para evaluar una alianza.
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <a href="https://wa.me/56999398171?text=Hola%2C%20quiero%20ser%20partner%20de%20RutaBrasil" target="_blank" rel="noopener noreferrer" className="inline-block bg-brand text-white font-bold rounded-full px-7 py-3 no-underline hover:bg-brand-dark transition">
                Postular mi negocio →
              </a>
              <Link href="/" className="inline-block border border-gray-300 rounded-full px-7 py-3 text-sm font-semibold text-ink hover:border-brand hover:text-brand transition">
                Volver al inicio
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
