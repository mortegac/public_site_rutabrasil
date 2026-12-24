import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Cookies",
  description: "Qué cookies y almacenamiento local usa rutabrasil.co y cómo controlarlos.",
  alternates: { canonical: "/cookies" },
};

export default function Page() {
  return (
    <LegalPage title="Cookies" updated="24 de diciembre de 2026">
      <p>Las cookies y el almacenamiento local son datos que un sitio guarda en tu navegador.</p>
      <h2>Qué usamos</h2>
      <ul>
        <li><strong>Necesarios y de preferencias:</strong> idioma, país, borrador del viaje e identificador aleatorio del planificador, guardados en el almacenamiento local. Si eliges un país, la cookie <code>rb_locale</code> (hasta 1 año) recuerda qué portada mostrarte. Para sugerirte una, usamos el país de tu dirección IP sin guardarlo.</li>
        <li><strong>Seguridad:</strong> <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">Cloudflare Turnstile</a> comprueba que los formularios no los envíe un robot.</li>
        <li><strong>Analítica (solo si la aceptas):</strong> <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer">Google</a> Analytics a través de Google Tag Manager y nuestra medición propia. Esta última usa la cookie <code>rb_aid</code> (un identificador aleatorio, hasta 1 año) y recuerda durante 30 días de qué campaña llegaste. Tu elección se guarda en la cookie <code>rb_consent</code> (hasta 1 año) y vale también para <a href="https://planner.rutabrasil.co" target="_blank" rel="noopener noreferrer">planner.rutabrasil.co</a>, donde usamos la misma medición.</li>
        <li><strong>Marketing (solo si lo aceptas):</strong> el píxel de <a href="https://www.facebook.com/privacy/policies/cookies" target="_blank" rel="noopener noreferrer">Meta</a> y las cookies publicitarias de Google.</li>
      </ul>
      <p>Google Tag Manager se carga siempre, pero sin tu permiso funciona en modo sin consentimiento: no guarda cookies y puede enviar a Google señales sin identificadores.</p>
      <p>Si guardas un viaje, lo registramos en nuestros servidores como parte del servicio, aunque rechaces la analítica.</p>
      <h2>Cómo controlarlos</h2>
      <p>Cambia tu elección cuando quieras con «Preferencias de cookies», al pie de cada página. También puedes borrar las cookies y los datos del sitio desde tu navegador; si lo haces, se pierden tu borrador y tus preferencias.</p>
      <p>Para más información escribe a <a href="mailto:hola@rutabrasil.co">hola@rutabrasil.co</a>.</p>
    </LegalPage>
  );
}
