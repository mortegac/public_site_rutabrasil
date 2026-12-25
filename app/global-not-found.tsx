// 404 de direcciones que no existen: el layout raíz es dinámico ([locale]) y Next no puede colgarlo de él.
import type { Metadata } from "next";
import NotFoundContent from "@/components/NotFoundContent";
import RootDocument from "@/components/RootDocument";

export const metadata: Metadata = { title: "Página no encontrada | Ruta Brasil" };

export default function GlobalNotFound() {
  return (
    <RootDocument>
      <NotFoundContent />
    </RootDocument>
  );
}
