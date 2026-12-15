import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Términos de uso",
  description: "Condiciones para usar rutabrasil.co, su contenido, el planificador y la información de terceros.",
  alternates: { canonical: "/terminos-de-uso" },
};

export default function Page() {
  return (
    <LegalPage title="Términos de uso">
      <p>Al usar rutabrasil.co aceptas estas condiciones.</p>
      <h2>Información orientativa</h2>
      <p>Las guías, precios, horarios, presupuestos e itinerarios son orientativos y pueden cambiar. Confírmalos con quien presta el servicio antes de pagar o viajar. Los requisitos migratorios y las recomendaciones de seguridad se revisan con las autoridades correspondientes.</p>
      <h2>Proveedores y enlaces de terceros</h2>
      <p>Mencionar a un proveedor o enlazar un sitio no significa que lo hayamos verificado ni que lo recomendemos, salvo que lo indiquemos expresamente. La contratación es entre tú y el proveedor, con sus propias condiciones.</p>
      <h2>Programas RutaBusiness y RutaPartners</h2>
      <p>Enviar una solicitud no crea un contrato, no garantiza la incorporación ni genera cobros o comisiones. Los precios y las tasas publicados son propuestas; las condiciones definitivas se informarán antes de activar cada programa.</p>
      <h2>Uso del sitio</h2>
      <p>No uses el sitio para actividades ilícitas, envíos automatizados o intentos de acceso no autorizado. Los datos que ingreses deben ser verdaderos y tuyos.</p>
      <h2>Contenido</h2>
      <p>Los textos y la marca de rutabrasil.co no se pueden copiar con fines comerciales sin permiso. Las fotografías de terceros conservan la licencia indicada en sus créditos.</p>
      <h2>Responsabilidad</h2>
      <p>Hasta donde lo permita la ley, no respondemos por pérdidas derivadas de decisiones tomadas solo con la información del sitio ni por los servicios de terceros. Nada de esto limita los derechos que te reconoce la ley como consumidor.</p>
      <h2>Privacidad y cambios</h2>
      <p>Consulta el <Link href="/aviso-de-privacidade">aviso de privacidad</Link>. Podemos actualizar estas condiciones; la fecha de arriba indica la versión vigente. Dudas: <a href="mailto:hola@rutabrasil.co">hola@rutabrasil.co</a>.</p>
    </LegalPage>
  );
}
