// 404 de direcciones que no existen: con varios layouts raíz, Next no tiene uno del que colgarlo.
import type { Metadata } from "next";
import Link from "next/link";
import RootDocument from "@/components/RootDocument";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";

export const metadata: Metadata = { title: "Página no encontrada | Ruta Brasil" };

export default function GlobalNotFound() {
  return (
    <RootDocument>
      <Navbar />
      <main className="flex-1 px-[5%] pt-[160px] pb-24 text-center">
        <h1>Página no encontrada</h1>
        <p className="mb-6 text-muted">La dirección que abriste no existe o cambió.</p>
        <Link href="/" className="inline-flex rounded-full bg-brand px-6 py-3 font-bold text-white">Ir a la portada</Link>
      </main>
      <Footer />
    </RootDocument>
  );
}
