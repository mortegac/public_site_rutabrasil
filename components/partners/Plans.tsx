import { PLANES } from "@/lib/signup";

export default function Plans() {
  return (
    <>
      <ul className="grid gap-4 md:grid-cols-3">
        {PLANES.map((p) => (
          <li key={p.id} className="rounded-xl border border-sand-dark bg-white p-6">
            <h3 className="font-heading font-bold !mb-1 !text-lg">{p.nombre}</h3>
            <p className="text-2xl font-extrabold text-brand">{p.precio}</p>
            <p className="mb-3 text-xs font-bold uppercase tracking-wide text-muted">Propuesta por validar</p>
            <ul className="list-disc pl-5 text-sm">
              {p.incluye.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-muted">
        Los precios y las funciones pueden cambiar antes del lanzamiento. No hay cobros activos y elegir un plan en el formulario solo indica tu interés.
      </p>
    </>
  );
}
