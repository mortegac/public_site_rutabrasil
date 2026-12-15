import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description: "Qué datos recoge rutabrasil.co, para qué los usa y cómo pedir que se corrijan o eliminen.",
  alternates: { canonical: "/aviso-de-privacidade" },
};

export default function Page() {
  return (
    <LegalPage title="Aviso de privacidad">
      <p>Este aviso explica qué datos trata rutabrasil.co y para qué. Para cualquier consulta escribe a <a href="mailto:hola@rutabrasil.co">hola@rutabrasil.co</a>.</p>
      <h2>Qué datos recogemos</h2>
      <ul>
        <li>Cuando guardas un viaje en el planificador: correo, nombre y teléfono si los escribes, país de origen, preferencias e itinerario del viaje, y si aceptaste recibir novedades.</li>
        <li>Cuando postulas a RutaBusiness o RutaPartners: los datos de contacto, del negocio o del perfil que escribas en el formulario y la fecha en que aceptaste este aviso. Los usamos para revisar tu solicitud y contactarte.</li>
        <li>En tu navegador: idioma, país elegido, el borrador de tu viaje y un identificador aleatorio.</li>
        <li>Datos de navegación y del dispositivo que recogen las herramientas de medición y seguridad.</li>
      </ul>
      <h2>Para qué los usamos</h2>
      <ul>
        <li>Guardar tu viaje y enviarte tu itinerario.</li>
        <li>Enviarte novedades, solo si lo aceptaste. Puedes retirar ese permiso cuando quieras.</li>
        <li>Entender cómo se usa el sitio, mejorarlo y protegerlo contra abusos.</li>
      </ul>
      <h2>Quién más interviene</h2>
      <p>No vendemos tus datos. Usamos proveedores que los procesan para prestar el servicio: Amazon Web Services (almacenamiento), Vercel (alojamiento del sitio), Resend (envío de correos), Cloudflare (verificación contra robots) y Google (Tag Manager). Algunos procesan datos fuera de tu país.</p>
      <h2>Cuánto tiempo los guardamos</h2>
      <p>Mientras sean necesarios para los fines anteriores o hasta que pidas eliminarlos.</p>
      <h2>Tus derechos</h2>
      <p>Puedes pedir acceso, corrección o eliminación de tus datos, u oponerte a su uso, escribiendo a <a href="mailto:hola@rutabrasil.co">hola@rutabrasil.co</a>.</p>
      <h2>Cookies</h2>
      <p>Revisa la <Link href="/cookies">página de cookies</Link>.</p>
    </LegalPage>
  );
}
