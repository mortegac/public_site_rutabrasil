import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Cookies",
  description: "Qué cookies y almacenamiento local usa rutabrasil.co y cómo controlarlos.",
  alternates: { canonical: "/cookies" },
};

export default function Page() {
  return (
    <LegalPage title="Cookies">
      <p>Las cookies y el almacenamiento local son datos que un sitio guarda en tu navegador.</p>
      <h2>Qué usamos</h2>
      <ul>
        <li><strong>Necesarios y de preferencias:</strong> idioma, país, borrador del viaje e identificador aleatorio del planificador, guardados en el almacenamiento local.</li>
        <li><strong>Seguridad:</strong> <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">Cloudflare Turnstile</a> comprueba que los formularios no los envíe un robot.</li>
        <li><strong>Medición y marketing:</strong> cargamos <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer">Google</a> Tag Manager, que puede activar herramientas que guardan cookies.</li>
      </ul>
      <h2>Cómo controlarlos</h2>
      <p>Todavía no tenemos un panel de preferencias en el sitio. Puedes bloquear o borrar las cookies y los datos del sitio desde la configuración de tu navegador. Si lo haces, se pierden tu borrador y tus preferencias.</p>
      <p>Para más información escribe a <a href="mailto:hola@rutabrasil.co">hola@rutabrasil.co</a>.</p>
    </LegalPage>
  );
}
