// Contenido del 404, con encabezado y pie: lo usan global-not-found y app/[locale]/not-found.
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";
import Link from "@/components/ui/LocaleLink";

export default function NotFoundContent() {
  return (
    <>
      <Navbar />
      <main className="flex-1 px-[5%] pt-[160px] pb-24 text-center">
        <h1>Página no encontrada</h1>
        <p className="mb-6 text-muted">La dirección que abriste no existe o cambió.</p>
        <Link href="/" className="inline-flex rounded-full bg-brand px-6 py-3 font-bold text-white">Ir a la portada</Link>
      </main>
      <Footer />
    </>
  );
}
